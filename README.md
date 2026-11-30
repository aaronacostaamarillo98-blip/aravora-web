# aravora.studio — asistentes de IA para empresas en Paraguay

Sitio web de **aravora.studio**: asistentes de IA que responden por WhatsApp con los datos de la empresa (saldo, stock, precios) y un resumen semanal para la gerencia. También ofrece páginas web para negocios.

🔗 **Sitio en vivo:** https://aaronacostaamarillo98-blip.github.io/aravora-web/

## Qué incluye

- `index.html` + `simple.css` + `js/sitio.js`: la página principal.
- `privacidad.html` y `terminos.html`.
- `demos/`: webs de ejemplo (Barbería Tava, Aura, Nativa) que se muestran como casos.
- `img/`: imágenes en WebP. `compartir.jpg` es la tarjeta para redes (Open Graph).

## Cómo funcionan los botones de WhatsApp

Cada botón trae en el HTML su enlace `https://wa.me/595992955763?text=...` con el mensaje ya escrito, así funciona aunque el JavaScript no cargue. El texto también está en `data-wa`, y `js/sitio.js` lo usa para registrar el clic en el píxel de Meta como `Contact`.

Para cambiar el número de WhatsApp, reemplazá `595992955763` en `index.html`.

## Tecnología

HTML, CSS y JavaScript sin frameworks, publicado en GitHub Pages.

## Autor

**Aaron Acosta** · Paraguay · [Instagram de aravora](https://instagram.com/aravora.studio)
