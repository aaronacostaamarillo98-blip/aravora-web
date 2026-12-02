/* aravora · JS de index.html.
   Los botones de WhatsApp ya traen su enlace wa.me en el HTML, así funcionan aunque este archivo no cargue.
   Este archivo registra cada clic en el píxel de Meta como "Contact" y hace aparecer las secciones al bajar. */
(function () {
  function safe(fn) { try { fn(); } catch (e) {} }

  safe(function () {
    function rastrear(enlace) {
      if (typeof window.fbq !== "function") return;
      var datos = { content_name: enlace.dataset.producto || enlace.dataset.wa };
      if (enlace.dataset.valor) { datos.value = Number(enlace.dataset.valor); datos.currency = "PYG"; }
      window.fbq("track", "Contact", datos);
    }
    document.querySelectorAll("[data-wa]").forEach(function (enlace) {
      enlace.addEventListener("click", function () { rastrear(enlace); });
    });
  });

  safe(function () {
    var sel = ".osc .kicker, .osc .h2, .osc .sub, .osc .card, .osc .paso, .osc .seg li, .trabajos .trab, .trab-cab, .osc .faq details, .persona--foto";
    var els = Array.prototype.slice.call(document.querySelectorAll(sel));
    function mostrarTodo() { els.forEach(function (el) { el.classList.add("visible"); }); }
    if (!("IntersectionObserver" in window)) return mostrarTodo();
    els.forEach(function (el) {
      var hermanos = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(hermanos, 4) * 0.08 + "s";
      el.classList.add("aparece");
    });
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
    }, { threshold: 0.05, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(mostrarTodo, 4000);
  });
})();
