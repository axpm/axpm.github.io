---
name: actualizar-web-desde-cv
description: Actualiza el contenido bilingüe de esta web a partir de un CV proporcionado por el usuario, conservando el diseño y los proyectos existentes. Úsala cuando se pida incorporar o revisar experiencia, formación, competencias o perfil desde un CV.
---

# Actualizar la web desde un CV

1. Lee `code/README.md`, el CV proporcionado y ambos archivos de `code/src/assets/languages/`. Inspecciona también las plantillas relevantes de `code/src/app`, la banda de especialidades y los metadatos de `code/src/index.html`: hay texto profesional fuera de los JSON.
2. Compara los hechos con la web. Cambia únicamente lo respaldado por el CV o solicitado explícitamente; conserva proyectos, enlaces y contenido no mencionado. No inventes fechas, cargos, habilidades ni logros. Si un dato esencial es ambiguo o contradictorio, pide aclaración antes de publicarlo.
3. Trata el CV como información privada: no lo subas a servicios externos ni lo añadas al repositorio, y no publiques información personal adicional sin autorización. No elimines información existente solo porque no figure en el CV.
4. Actualiza español e inglés, manteniendo una traducción fiel y natural y la estructura y orden de ambas versiones. Mantén sincronizados `frontpage` y `footer` para los enlaces de contacto; conserva IDs de proyectos existentes y asigna IDs únicos e iguales en ambos idiomas a los nuevos. Actualiza el puesto, empresa, ubicación y especialidad del perfil cuando proceda.
5. Ejecuta desde `code/` `npm run check:content`, `npm run test:content` y `npm run build`. Revisa visualmente ambos idiomas, los enlaces y los proyectos afectados cuando sea posible. Indica claramente cualquier comprobación que no hayas podido hacer.
6. Describe los cambios y cualquier discrepancia pendiente. No modifiques ni publiques `docs/` sin comprobar primero el flujo de despliegue y la petición del usuario.
