# Web personal

Aplicación Angular bilingüe. El código fuente está en `code/src`; `docs/` en la raíz contiene una versión generada de la web y no es la fuente de edición.

## Desarrollo y comprobaciones

Desde `code/`, con Node.js compatible con Angular 15 y las dependencias instaladas con `npm ci`:

```sh
npm start
npm run check:content
npm run test:content
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
```

La compilación valida primero el contenido y genera la versión optimizada en `code/dist/WebCVtemplate`. No copia ni publica automáticamente en `docs/`: verifica la configuración de GitHub Pages antes de actualizar la salida publicada. No edites a mano los archivos generados, `node_modules` ni `.angular`; aunque estén en `.gitignore`, algunos ya están versionados y no se dejan de seguir automáticamente.

## Actualizar el CV

El contenido principal está en `src/assets/languages/es-ES.json` y `en-US.json`. Actualiza ambos idiomas y conserva las mismas claves y el mismo orden:

- `frontpage`: nombre, presentación, puesto actual, empresa, ubicación y especialidad.
- `experience_section`: experiencias y estudios/certificaciones; añade o elimina un objeto completo en cada idioma. Los enlaces vacíos no muestran botón.
- `info_section`: idiomas y herramientas. `stars` es un entero entre 0 y 5.
- `proyect_section.proyects`: añade o elimina cada proyecto en ambos idiomas, con `id` e `identifier` iguales y únicos, en el mismo orden. `img_path` apunta a un archivo de `src/assets`; `link` puede estar vacío.
- Las direcciones de contacto aparecen en `frontpage` y `footer`; mantenlas iguales.

El contenido de los archivos JSON es el utilizado para compilar. Algunas etiquetas y textos editoriales también están en las plantillas HTML de `src/app`, incluidos los encabezados de sección, la banda de especialidades y los textos de pie de página. Si cambia el enfoque profesional, revísalos en ambos idiomas, así como el título y los metadatos de `src/index.html`. Conserva las secciones y proyectos ajenos al CV salvo indicación expresa.

`check:content` detecta diferencias estructurales entre idiomas, errores de identificadores, imágenes de proyecto ausentes, puntuaciones inválidas y discrepancias de contacto. No verifica la exactitud de los hechos ni la calidad de las traducciones: revisa ambos idiomas y el aspecto en móvil y escritorio. Para una actualización asistida, usa la skill `actualizar-web-desde-cv`.

## Estilos e imágenes

Los colores y el gestor de puntos de ruptura compartidos están en `src/_tokens.scss` y `src/mediaQueryManager.scss`; `src/styles.scss` contiene los estilos globales. Los componentes importan únicamente los tokens, no todos los estilos globales.

La portada separa los estilos generales y los de la tarjeta de perfil en dos archivos. Angular aplica el presupuesto de estilos a cada archivo por separado; esta separación facilita su mantenimiento, pero no reduce por sí misma el CSS total descargado.

En pantallas de hasta 900 px, conserva un tamaño legible para el texto y áreas táctiles de al menos 44 × 44 px en los controles. Comprueba también el menú y el diálogo de proyectos con el móvil en horizontal y vertical.

Mantén los originales editables y utiliza versiones optimizadas para la web. La imagen de portada original PNG se transforma en WebP, manteniendo sus dimensiones; el PNG y la imagen de ejemplo no se copian en la compilación. Al sustituirla, regenera `src/assets/images/apm-poster-cover.webp` a partir del original, comprueba el resultado visualmente y mantén actualizados `width` y `height` en la plantilla. Para imágenes grandes, elige dimensiones acordes a su tamaño de presentación; usa carga diferida solo para imágenes fuera de la vista inicial.

Referencias: [skills de Copilot](https://docs.github.com/copilot/how-tos/use-copilot-agents/coding-agent/create-skills) y [rendimiento de imágenes](https://web.dev/learn/performance/image-performance).
