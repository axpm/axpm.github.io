const fs = require('node:fs');
const path = require('node:path');

function validateContent(es, en, assetExists) {
  const errors = [];

  function compare(a, b, location) {
    if (Array.isArray(a)) {
      if (!Array.isArray(b)) {
        errors.push(`${location}: expected an array in both languages`);
        return;
      }
      if (a.length !== b.length) errors.push(`${location}: different number of entries`);
      a.slice(0, b.length).forEach((value, index) => compare(value, b[index], `${location}[${index}]`));
    } else if (a !== null && typeof a === 'object') {
      if (b === null || typeof b !== 'object' || Array.isArray(b)) {
        errors.push(`${location}: expected an object in both languages`);
        return;
      }
      const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
      for (const key of keys) {
        if (!(key in a) || !(key in b)) errors.push(`${location}.${key}: missing in one language`);
        else compare(a[key], b[key], `${location}.${key}`);
      }
    } else if (typeof a !== typeof b || b === null) {
      errors.push(`${location}: different value types`);
    }
  }

  compare(es, en, 'content');
  for (const [locale, content] of [['es-ES', es], ['en-US', en]]) {
    const projects = content.proyect_section?.proyects;
    if (!Array.isArray(projects)) {
      errors.push(`${locale}: missing projects array`);
      continue;
    }
    const ids = new Set();
    for (const project of projects) {
      if (!project || typeof project.identifier !== 'string' || !project.identifier.trim()) {
        errors.push(`${locale}: project requires an identifier`);
        continue;
      }
      if (ids.has(project.identifier)) errors.push(`${locale}: duplicate project identifier ${project.identifier}`);
      ids.add(project.identifier);
      if (project.id !== project.identifier) errors.push(`${locale}: id and identifier differ for ${project.identifier}`);
      if (typeof project.img_path !== 'string' || !assetExists(project.img_path)) {
        errors.push(`${locale}: missing image for ${project.identifier}: ${project.img_path}`);
      }
    }
    for (const language of content.info_section?.languages || []) {
      if (!Number.isInteger(language.stars) || language.stars < 0 || language.stars > 5) {
        errors.push(`${locale}: language stars must be an integer from 0 to 5`);
      }
    }
    for (const key of ['linkedin', 'github', 'email']) {
      if (content.frontpage?.[key] !== content.footer?.[key]) {
        errors.push(`${locale}: frontpage and footer ${key} differ`);
      }
    }
  }
  if (Array.isArray(es.proyect_section?.proyects) && Array.isArray(en.proyect_section?.proyects)) {
    es.proyect_section.proyects.forEach((project, index) => {
      if (en.proyect_section.proyects[index] && project.identifier !== en.proyect_section.proyects[index].identifier) {
        errors.push(`projects[${index}]: identifiers or order differ between languages`);
      }
    });
  }
  return errors;
}

if (require.main === module) {
  try {
    const src = path.resolve(__dirname, '..', 'src');
    const readLocale = locale => JSON.parse(fs.readFileSync(path.join(src, 'assets', 'languages', `${locale}.json`), 'utf8'));
    const errors = validateContent(readLocale('es-ES'), readLocale('en-US'), asset => {
      const assetRoot = path.resolve(src, 'assets');
      const resolved = path.resolve(src, asset);
      return resolved.startsWith(assetRoot + path.sep) && fs.existsSync(resolved) && fs.statSync(resolved).isFile();
    });
    if (errors.length) {
      console.error(errors.join('\n'));
      process.exitCode = 1;
    } else {
      console.log('Content validation passed for es-ES and en-US.');
    }
  } catch (error) {
    console.error(`Content validation failed: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { validateContent };
