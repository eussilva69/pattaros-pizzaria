// Scripts inline do layout. Rodam assim que o HTML chega, sem esperar o React.
//
// Regra: nada aqui altera atributos de elementos que o React hidrata (isso
// gera aviso de hidratação). O estado vai no <html> (que tem
// suppressHydrationWarning) e as animações usam a Web Animations API.

/** No <head>: marca que há JS, para o CSS esconder o que vai ser revelado. */
export const HEAD_SCRIPT = `document.documentElement.classList.add("js")`;

/** No fim do <body>: header, carrossel, menu e revelações. */
export const BODY_SCRIPT = `(function () {
  var d = document, h = d.documentElement, w = window;
  var reduce = w.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var scrolled = false;
  function onScroll() {
    var s = w.scrollY > 24;
    if (s === scrolled) return;
    scrolled = s;
    if (s) h.setAttribute("data-scrolled", ""); else h.removeAttribute("data-scrolled");
  }
  onScroll();
  w.addEventListener("scroll", onScroll, { passive: true });

  d.addEventListener("click", function (e) {
    var t = e.target;
    if (!(t instanceof Element)) return;

    var arrow = t.closest("[data-slide]");
    if (arrow) {
      var track = d.getElementById(arrow.getAttribute("aria-controls") || "");
      if (!track) return;
      var max = track.scrollWidth - track.clientWidth;
      var next = track.scrollLeft + (arrow.getAttribute("data-slide") === "next" ? 1 : -1) * track.clientWidth;
      if (next > max + 4) next = 0; else if (next < -4) next = max;
      track.scrollTo({ left: next, behavior: reduce ? "auto" : "smooth" });
      return;
    }

    var link = t.closest("[popover] a");
    if (link) {
      var pop = link.closest("[popover]");
      if (pop && pop.hidePopover) pop.hidePopover();
    }
  });

  if (reduce || !("IntersectionObserver" in w) || !Element.prototype.animate) {
    h.classList.remove("js");
    return;
  }

  var ease = "cubic-bezier(.22,1,.36,1)";
  function play(el) {
    var kind = el.getAttribute("data-reveal");
    var delay = Number(el.getAttribute("data-delay")) || 0;
    if (kind === "letters") {
      el.querySelectorAll(".ch").forEach(function (c, i) {
        c.animate(
          [{ opacity: 0.001, filter: "blur(10px)", transform: "translateY(.3em)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }],
          { duration: 700, delay: delay + i * 22, easing: ease, fill: "both" }
        );
      });
    } else if (kind === "odo") {
      el.querySelectorAll("[data-d]").forEach(function (c, i) {
        c.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(" + -10 * Number(c.getAttribute("data-d")) + "%)" }],
          { duration: 1800, delay: delay + i * 140, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }
        );
      });
    } else {
      el.animate(
        [{ opacity: 0.001, transform: "translateY(60px)" }, { opacity: 1, transform: "none" }],
        { duration: 1000, delay: delay, easing: ease, fill: "both" }
      );
    }
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      play(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  d.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });
})();`;
