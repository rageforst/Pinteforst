/* ═══════════════════════════════════════════════════════════
   GRIMORIO DIGITAL DE ARRABAL · V1
   1. El Sigilo Mutante (Brief §05)
   2. Revelado al hacer scroll (Brief §06)
   3. Filtros de Trabajos
   ═══════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  var DUR = { corta: 600, media: 900, larga: 1200 };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── 1 · EL SIGILO MUTANTE ─────────────────────────────
     Cada visita carga una variante distinta (nunca la misma
     dos veces seguidas). Tras unos segundos vuelve lentamente
     al Sigilo Maestro — sin morph agresivo, solo un fundido. */

  var NS = "http://www.w3.org/2000/svg";

  function svg(inner, color) {
    return (
      '<svg viewBox="0 0 200 200" fill="none" stroke-linecap="round" xmlns="' + NS + '">' +
      '<g stroke="' + color + '" stroke-width="1.6">' + inner + "</g></svg>"
    );
  }

  var PAPEL = "#ece7dc";
  var AZUL = "#6d84f0";
  var VERDE = "#58bd8c";

  /* Sigilo Maestro: círculo, triángulo y eje. El estado original. */
  var SIGILO_MAESTRO = {
    id: "SIGILO MAESTRO",
    autor: "Arrabal Creativo",
    mutacion: "Estado original",
    fecha: "",
    svg: svg(
      '<circle cx="100" cy="100" r="78"/>' +
      '<path d="M100 30 L165 145 H35 Z"/>' +
      '<line x1="100" y1="30" x2="100" y2="170"/>' +
      '<circle cx="100" cy="100" r="6" fill="' + PAPEL + '" stroke="none"/>',
      PAPEL
    )
  };

  var VARIANTES = [
    {
      id: "SIGILO 042",
      autor: "Ernesto Ramírez",
      mutacion: "Lettering",
      fecha: "Julio 2026",
      svg: svg(
        '<circle cx="100" cy="100" r="78"/>' +
        '<path d="M55 140 Q100 30 145 140"/>' +
        '<line x1="72" y1="112" x2="128" y2="112"/>' +
        '<circle cx="100" cy="58" r="5"/>',
        AZUL
      )
    },
    {
      id: "SIGILO 017",
      autor: "Arrabal Creativo",
      mutacion: "Editorial",
      fecha: "Mayo 2026",
      svg: svg(
        '<rect x="42" y="42" width="116" height="116"/>' +
        '<line x1="42" y1="80" x2="158" y2="80"/>' +
        '<line x1="42" y1="120" x2="158" y2="120"/>' +
        '<circle cx="100" cy="100" r="78"/>',
        VERDE
      )
    },
    {
      id: "SIGILO 089",
      autor: "Arrabal Creativo",
      mutacion: "Ilustración",
      fecha: "Junio 2026",
      svg: svg(
        '<circle cx="100" cy="100" r="78"/>' +
        '<circle cx="100" cy="72" r="34"/>' +
        '<circle cx="76" cy="122" r="34"/>' +
        '<circle cx="124" cy="122" r="34"/>',
        AZUL
      )
    },
    {
      id: "SIGILO 023",
      autor: "Arrabal Creativo",
      mutacion: "Identidad",
      fecha: "Abril 2026",
      svg: svg(
        '<path d="M100 22 L178 100 L100 178 L22 100 Z"/>' +
        '<circle cx="100" cy="100" r="50"/>' +
        '<line x1="100" y1="22" x2="100" y2="178"/>' +
        '<line x1="22" y1="100" x2="178" y2="100"/>',
        VERDE
      )
    },
    {
      id: "SIGILO 061",
      autor: "Arrabal Creativo",
      mutacion: "Movimiento",
      fecha: "Julio 2026",
      svg: svg(
        '<circle cx="100" cy="100" r="78"/>' +
        '<path d="M100 100 m-58 0 a58 58 0 0 1 58 -58"/>' +
        '<path d="M100 100 m58 0 a58 58 0 0 1 -58 58"/>' +
        '<circle cx="100" cy="100" r="8"/>',
        AZUL
      )
    }
  ];

  function montarSigilo() {
    var stage = document.getElementById("sigilo-stage");
    var caption = document.getElementById("sigilo-caption");
    if (!stage || !caption) return;

    /* Variante distinta a la de la visita anterior */
    var previa = -1;
    try { previa = parseInt(localStorage.getItem("arrabal-sigilo"), 10); } catch (e) {}
    var idx;
    do { idx = Math.floor(Math.random() * VARIANTES.length); }
    while (VARIANTES.length > 1 && idx === previa);
    try { localStorage.setItem("arrabal-sigilo", String(idx)); } catch (e) {}

    var variante = VARIANTES[idx];

    function capa(def, visible) {
      var wrap = document.createElement("div");
      wrap.innerHTML = def.svg;
      var el = wrap.firstChild;
      el.style.opacity = visible ? "1" : "0";
      el.style.transition =
        "opacity " + (DUR.larga * 2) + "ms cubic-bezier(0.76, 0, 0.24, 1)";
      stage.appendChild(el);
      return el;
    }

    var capaVariante = capa(variante, true);
    var capaMaestro = capa(SIGILO_MAESTRO, false);

    function leyenda(def) {
      caption.textContent = [def.id, def.autor, def.mutacion, def.fecha]
        .filter(Boolean)
        .join(" · ");
    }

    leyenda(variante);

    if (reduceMotion) return;

    /* Trazo que se dibuja lentamente al entrar */
    capaVariante.querySelectorAll("circle, path, rect, line").forEach(function (forma, i) {
      var largo = 600;
      try { largo = Math.ceil(forma.getTotalLength()); } catch (e) {}
      forma.style.strokeDasharray = largo;
      forma.style.strokeDashoffset = largo;
      forma.style.transition =
        "stroke-dashoffset " + DUR.larga + "ms cubic-bezier(0.16, 1, 0.3, 1) " + (i * 180) + "ms";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          forma.style.strokeDashoffset = "0";
        });
      });
    });

    /* Tras unos segundos, regresa lentamente al Sigilo Maestro */
    setTimeout(function () {
      caption.style.opacity = "0";
      capaVariante.style.opacity = "0";
      capaMaestro.style.opacity = "1";
      setTimeout(function () {
        leyenda(SIGILO_MAESTRO);
        caption.style.opacity = "0.8";
      }, DUR.larga);
    }, 7000);
  }

  /* ── 2 · REVELADO AL HACER SCROLL ──────────────────────
     Fade orgánico + blur muy sutil. Nada de bounce. */

  function montarRevelado() {
    var elementos = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      elementos.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("is-visible");
            observer.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    elementos.forEach(function (el) { observer.observe(el); });
  }

  /* ── 3 · FILTROS DE TRABAJOS ───────────────────────────── */

  function montarFiltros() {
    var botones = document.querySelectorAll(".filtro");
    var trabajos = document.querySelectorAll(".trabajo");
    botones.forEach(function (boton) {
      boton.addEventListener("click", function () {
        botones.forEach(function (b) { b.classList.remove("is-active"); });
        boton.classList.add("is-active");
        var filtro = boton.dataset.filtro;
        trabajos.forEach(function (trabajo) {
          var visible = filtro === "todos" || trabajo.dataset.cat === filtro;
          trabajo.classList.toggle("filtrado", !visible);
        });
      });
    });
  }

  /* ── Sigilos decorativos para las tarjetas de Trabajos ── */

  var SIGILOS_TARJETA = [
    '<circle cx="100" cy="100" r="70"/><path d="M100 40 L152 130 H48 Z"/>',
    '<rect x="45" y="45" width="110" height="110"/><line x1="45" y1="100" x2="155" y2="100"/><line x1="100" y1="45" x2="100" y2="155"/>',
    '<path d="M55 140 Q100 40 145 140"/><line x1="70" y1="112" x2="130" y2="112"/>',
    '<circle cx="100" cy="80" r="38"/><circle cx="78" cy="120" r="38"/><circle cx="122" cy="120" r="38"/>',
    '<path d="M100 30 L170 100 L100 170 L30 100 Z"/><circle cx="100" cy="100" r="42"/>',
    '<circle cx="100" cy="100" r="70"/><path d="M100 100 m-50 0 a50 50 0 0 1 50 -50"/><path d="M100 100 m50 0 a50 50 0 0 1 -50 50"/>'
  ];

  function montarVisuales() {
    document.querySelectorAll(".trabajo-visual").forEach(function (visual, i) {
      var color = i % 2 === 0 ? AZUL : VERDE;
      visual.innerHTML = svg(SIGILOS_TARJETA[i % SIGILOS_TARJETA.length], color);
    });
  }

  montarSigilo();
  montarRevelado();
  montarFiltros();
  montarVisuales();
})();
