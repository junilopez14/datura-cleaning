# Datura Cleaning

Landing page estática en HTML5, CSS3 y JavaScript vanilla, preparada para publicarse directamente en GitHub Pages con el dominio `daturacleaning.com`.

## Editar el contenido

1. **Sustituir fotografías:** cambia los archivos de `assets/images/` manteniendo los nombres actuales, o actualiza sus rutas en `index.html`. Exporta fotografías optimizadas en WebP o AVIF cuando sea posible y conserva la proporción de cada hueco: `hero.jpg` en vertical 5:6, `about.jpg` en vertical 4:5, las de galería (`gallery-01.jpg` … `gallery-07.jpg`) en horizontal 4:3 a unos 840 × 630 px, y la imagen social `og-image.jpg` a 1200 × 630 px. Si cambias el número de fotos de la galería, actualiza también los `aria-label` de cada diapositiva y el texto inicial de `data-carousel-status` en `index.html`.
2. **No romper el carrusel:** conserva cada elemento `.carousel-slide`, sus atributos accesibles, el pie de foto y las dimensiones `width`/`height`. Se pueden añadir o quitar diapositivas; los indicadores se regeneran mediante JavaScript.
3. **Modificar servicios y textos:** edita las secciones correspondientes en `index.html`. Cada servicio es un `<article class="service-card">` y puede duplicarse o retirarse sin cambiar JavaScript.
4. **Actualizar WhatsApp:** busca `34622443469` en `index.html` y `404.html`. Cambia tanto el número de la URL `wa.me` como, si procede, el mensaje codificado. No añadas `+`, espacios ni guiones al número dentro de `wa.me`.
5. **Actualizar teléfono:** busca `+34622443469` en los enlaces `tel:` y `+34 622 443 469` en el texto visible. Revisa también el JSON-LD.
6. **Actualizar correo:** busca `antoniojuni1013@gmail.com` en `index.html` y `404.html`, incluidos los enlaces `mailto:` y el JSON-LD.
7. **Actualizar jardinería:** busca `https://daturamalaga.com` y sustituye la URL en la sección de jardinería y en el footer.
8. **Actualizar Open Graph:** sustituye `assets/images/og-image.jpg` por una imagen de 1200 × 630 px sin cambiar el nombre, o modifica las etiquetas `og:image`, `twitter:image` y el campo `image` del JSON-LD.

## Publicar en GitHub Pages

1. Sube todos los archivos a la rama que vaya a publicarse.
2. En el repositorio, abre **Settings → Pages** y selecciona la rama y la carpeta raíz.
3. Configura `daturacleaning.com` como dominio personalizado.
4. Comprueba que `CNAME` contiene únicamente `daturacleaning.com` y que `.nojekyll` existe y está vacío.
5. Configura el dominio usando los registros actuales que indiquen GitHub Pages y el proveedor del dominio. No reutilices registros antiguos sin verificarlos.
6. Cuando GitHub confirme el dominio y el certificado, activa **Enforce HTTPS**.

## Comprobaciones antes de publicar

- Prueba `index.html` y `404.html` en móvil y escritorio, especialmente a 320, 375, 430, 768, 1024 y 1440 px.
- Verifica menú, teclado, carrusel, gestos táctiles y la opción de movimiento reducido del sistema.
- Comprueba los enlaces de WhatsApp, teléfono, correo y jardinería.
- Revisa la consola del navegador y confirma que no hay recursos ausentes.
- En las herramientas del navegador, confirma que ninguna solicitud utiliza el protocolo no seguro; todos los recursos locales usan rutas relativas y los externos usan HTTPS.
- Comprueba de nuevo la vista previa social después de reemplazar `og-image.jpg`.

No hay formulario ni backend: el contacto funciona mediante WhatsApp, teléfono y correo electrónico.
