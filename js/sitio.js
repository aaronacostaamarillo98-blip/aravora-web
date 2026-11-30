/* aravora · JS de index.html.
   Los botones de WhatsApp ya traen su enlace wa.me en el HTML, así funcionan aunque este archivo no cargue.
   Este archivo solo registra cada clic en el píxel de Meta como "Contact". */
(function () {
  function rastrear(enlace) {
    if (typeof window.fbq !== "function") return;
    var datos = { content_name: enlace.dataset.producto || enlace.dataset.wa };
    if (enlace.dataset.valor) { datos.value = Number(enlace.dataset.valor); datos.currency = "PYG"; }
    window.fbq("track", "Contact", datos);
  }
  document.querySelectorAll("[data-wa]").forEach(function (enlace) {
    enlace.addEventListener("click", function () { rastrear(enlace); });
  });
})();
