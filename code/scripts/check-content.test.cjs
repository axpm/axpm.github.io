const test = require('node:test');
const assert = require('node:assert/strict');
const { validateContent } = require('./check-content.cjs');

function content() {
  return {
    frontpage: { linkedin: 'l', github: 'g', email: 'e' },
    footer: { linkedin: 'l', github: 'g', email: 'e' },
    info_section: { languages: [{ name: 'English', stars: 4 }] },
    proyect_section: { proyects: [{ id: 'one', identifier: 'one', img_path: 'assets/images/one.svg' }] }
  };
}

test('accepts consistent translated content', () => {
  assert.deepEqual(validateContent(content(), content(), () => true), []);
});

test('reports missing fields, inconsistent projects, images and links', () => {
  const es = content();
  const en = content();
  delete en.frontpage.email;
  en.footer.github = 'other';
  en.proyect_section.proyects[0].identifier = 'two';
  en.proyect_section.proyects.push({ id: 'two', identifier: 'two', img_path: 'missing.svg' });
  const errors = validateContent(es, en, image => image !== 'missing.svg').join('\n');
  for (const message of ['missing in one language', 'different number', 'id and identifier differ',
    'duplicate project identifier', 'missing image', 'frontpage and footer github differ', 'identifiers or order differ']) {
    assert.ok(errors.includes(message), message);
  }
});

test('rejects invalid language ratings', () => {
  const en = content();
  en.info_section.languages[0].stars = 6;
  assert.match(validateContent(content(), en, () => true).join('\n'), /stars must be an integer from 0 to 5/);
});
