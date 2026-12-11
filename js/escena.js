/* aravora · un solo bucle de scroll (Lenis + requestAnimationFrame).
   Maneja la escena "un día con el asistente" y la marca a todo el ancho del cierre.
   Sin JavaScript, la escena muestra toda la conversación de una vez. */
(function () {
  'use strict';
  function safe(fn) { try { fn(); } catch (e) {} }
  var reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v) { return Math.min(1, Math.max(0, v)); };
  var range = function (v, a, b) { return clamp((v - a) / (b - a)); };

  var PASOS = [
    { dia: 'Martes', hora: '09:12', estado: 'en línea', h: 'Tu vendedor pregunta <em>desde la calle.</em>', p: 'Sin llamar a la oficina ni buscar en planillas: le escribe al asistente por WhatsApp.' },
    { dia: 'Martes', hora: '09:12', estado: 'consultando…', h: 'Consulta tu sistema <em>sin tocarlo.</em>', p: 'Lee tu ERP, tu CRM o tus planillas en modo solo lectura. Cada vendedor ve solo sus clientes.' },
    { dia: 'Martes', hora: '09:12', estado: 'en línea', h: 'Responde en <em>segundos.</em>', p: 'Saldo, vencimientos, stock y qué conviene ofrecerle a ese cliente, en un solo mensaje.' },
    { dia: 'Martes', hora: '23:04', estado: 'en línea', h: 'A las 23:00 <em>también</em> atiende.', p: 'Tus clientes escriben al WhatsApp de la empresa y reciben respuesta. Si hace falta, pasa a una persona.' },
    { dia: 'Lunes', hora: '08:00', estado: 'en línea', h: 'Y el lunes, la gerencia recibe <em>el resumen.</em>', p: 'Ventas, visitas, metas por vendedor y clientes que dejaron de comprar. Sin armar planillas.' }
  ];

  /* ---- el bucle ---- */
  var subs = [], lenis = null;
  safe(function () {
    if (!reducido && window.Lenis) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
      document.documentElement.style.scrollBehavior = 'auto';
    }
  });
  function loop(t) { if (lenis) lenis.raf(t); for (var i = 0; i < subs.length; i++) safe(subs[i]); requestAnimationFrame(loop); }
  requestAnimationFrame(loop);

  function drive(sec, render) {
    var last = -1;
    subs.push(function () {
      var r = sec.getBoundingClientRect(), vh = innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      var p = clamp(-r.top / Math.max(1, r.height - vh));
      if (Math.abs(p - last) < 0.00005) return;
      last = p; render(p);
    });
  }

  /* anclas por Lenis, compensando la barra superior */
  safe(function () {
    if (!lenis) return;
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href'); if (id.length < 2) return;
        var t = document.querySelector(id); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: -68, duration: 1.4 });
      });
    });
  });

  /* ---- la escena ----
     0.04–0.90  cinco pasos, uno por quinto de la escena
  */
  safe(function () {
    var esc = document.getElementById('que-hace'); if (!esc) return;
    var h = document.getElementById('qh-t'), p = document.getElementById('escena-p');
    var dia = document.getElementById('reloj-dia'), hora = document.getElementById('reloj-hora'), estado = document.getElementById('chat-estado');
    var barras = Array.prototype.slice.call(esc.querySelectorAll('.barras b'));
    var msgs = Array.prototype.slice.call(esc.querySelectorAll('.m'));
    var actual = -1;
    function mostrar(paso) {
      var s = PASOS[paso];
      h.innerHTML = s.h; p.textContent = s.p; dia.textContent = s.dia; hora.textContent = s.hora; estado.textContent = s.estado;
      msgs.forEach(function (m) {
        var k = Number(m.getAttribute('data-s'));
        var esSis = m.classList.contains('sis');
        m.classList.toggle('fuera', esSis ? k !== paso : k > paso);
        // un fotograma después, para que la transición de entrada se vea
        requestAnimationFrame(function () { m.classList.toggle('ver', esSis ? k === paso : k <= paso); });
      });
    }
    drive(esc, function (pr) {
      var u = range(pr, 0.04, 0.9) * PASOS.length;
      var paso = Math.min(PASOS.length - 1, Math.floor(u));
      barras.forEach(function (b, i) { b.style.transform = 'scaleX(' + clamp(u - i) + ')'; });
      if (paso !== actual) { actual = paso; mostrar(paso); }
    });
    mostrar(0);
  });

  /* ---- la marca a todo el ancho ---- */
  safe(function () {
    var el = document.getElementById('marca-xl'); if (!el) return;
    function fit() {
      var par = el.parentElement, cs = getComputedStyle(par);
      el.style.fontSize = '100px';
      var disp = par.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), nat = el.offsetWidth;
      if (nat > 0) el.style.fontSize = (100 * disp / nat) + 'px';
    }
    fit(); if (document.fonts) document.fonts.ready.then(fit);
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(el.parentElement);
  });
})();
