# Automatización de cotizaciones — Landing page

Página de una sola sección para presentar el generador de cotizaciones a pymes en Chile.
HTML, CSS y JavaScript puros: se publica gratis en GitHub Pages.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La página completa |
| `css/styles.css` | Diseño y versión para celular |
| `js/main.js` | Menú, visor de capturas y formulario |
| `assets/demo.mp4` | Video del programa funcionando (se reproduce solo, sin sonido) |
| `assets/demo-poster.jpg` | Imagen que se ve mientras carga el video |
| `assets/captura-*.png` | Capturas del programa (formulario, PDF, errores y registro de cotizaciones) |
| `assets/og-image.png` | Imagen que aparece al compartir el link por WhatsApp (1200×630) |
| `assets/favicon.svg` | Ícono de la pestaña |

## Pendientes antes de publicar

1. ~~**Formspree**~~: listo, ya está configurado (`https://formspree.io/f/mdegvlkj`).
2. ~~**Vista previa de WhatsApp**~~: listo, configurado para `https://sebagonza324-glitch.github.io/cotizaciones/`.
3. ~~**Demo**~~: listo, video en `assets/demo.mp4`.

## Publicar en GitHub Pages

1. Crea una cuenta en https://github.com (si no tienes).
2. Arriba a la derecha: **+ → New repository**. Nombre: `cotizaciones`. Márcalo **Public** y pulsa **Create repository**.
3. En la página del repositorio nuevo, pulsa **uploading an existing file**.
4. Arrastra **todo el contenido** de esta carpeta (`index.html`, `css`, `js`, `assets`, `.nojekyll`, `README.md`) y pulsa **Commit changes**.
   - `.nojekyll` es un archivo oculto: si Windows no lo muestra, actívalo en el Explorador con **Vista → Mostrar → Elementos ocultos**. Si no lo subes, la página funciona igual.
5. Ve a **Settings → Pages**. En *Build and deployment*, *Source*: **Deploy from a branch**; *Branch*: **main** y carpeta **/ (root)**. Pulsa **Save**.
6. Espera 1 o 2 minutos y recarga. Arriba aparecerá: *Your site is live at* `https://sebagonza324-glitch.github.io/cotizaciones/`.

Para cambiar algo después: abre el archivo en GitHub, pulsa el lápiz ✏️, edita y pulsa **Commit changes**. La página se actualiza sola en un par de minutos.

## Crear el formulario en Formspree

1. Entra a https://formspree.io y crea una cuenta gratis con el correo donde quieres recibir los mensajes.
2. Pulsa **+ New Form** (o *Create form*). Nombre: `Contacto página cotizaciones`. Pulsa **Create**.
3. Verás una dirección como `https://formspree.io/f/xyzabcde`. Copia el código final (`xyzabcde`).
4. En `index.html`, reemplaza `TU_ID_FORMSPREE` por ese código.
5. Publica el cambio, abre tu página y envía un mensaje de prueba. La primera vez Formspree te manda un correo para **confirmar** el formulario: confírmalo.
6. Desde ahí, cada mensaje llega a tu correo. El plan gratis permite 50 envíos al mes.

## Probar la vista previa de WhatsApp

WhatsApp guarda la vista previa la primera vez que alguien comparte el link. Pruébala **después** de publicar la página.
Para forzar que se actualice, puedes usar https://developers.facebook.com/tools/debug/ y pulsar *Scrape Again*.
