// Tesoura D’ouro — interações do site
(function () {
  // Ampliar fotos ao clicar
  var lb = document.getElementById("lb");
  document.addEventListener("click", function (e) {
    var el = e.target;
    if (el.tagName === "IMG" && el.closest(".gal figure, .ambiente")) {
      lb.firstElementChild.src = el.src;
      lb.firstElementChild.alt = el.alt;
      lb.classList.add("on");
    } else if (lb.classList.contains("on")) {
      lb.classList.remove("on");
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") lb.classList.remove("on");
  });

  // Menu: destaca a seção que está na tela
  var links = document.querySelectorAll("nav a[href^='#']");
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (x) {
        if (!x.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + x.target.id;
          a.classList.toggle("active", on);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("section.sv[id]").forEach(function (s) { so.observe(s); });
  }

  // Entrada suave dos elementos ao descer a página
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sel = ".hero h1,.hero p,.hero .actions,.head h2,.head-text,.gal figure,.rev-box,.vis h2,.vis .sub,.card,.ambiente,.foot";
  var els = document.querySelectorAll(sel);
  els.forEach(function (el) {
    el.classList.add("reveal");
    var sib = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains("reveal"); });
    el.style.setProperty("--d", (Math.max(sib.indexOf(el), 0) * 0.12) + "s");
  });
  if ("IntersectionObserver" in window && !reduce) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (x) {
        if (x.isIntersecting) { x.target.classList.add("in"); ro.unobserve(x.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { ro.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }

  // Barra de progresso e efeito de saída do topo
  var root = document.documentElement, ticking = false;
  function onScroll() {
    var y = window.scrollY, max = root.scrollHeight - window.innerHeight;
    root.style.setProperty("--sp", max > 0 ? Math.min(y / max, 1).toFixed(4) : 0);
    if (!reduce) root.style.setProperty("--hp", Math.min(y / (window.innerHeight * 0.8), 1).toFixed(3));
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  // Vídeos: tocam quando aparecem na tela e pausam quando saem
  var videos = document.querySelectorAll("video.av");
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (x) {
      if (x.isIntersecting) {
        var p = x.target.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        x.target.pause();
      }
    });
  }, { threshold: 0.5 });
  videos.forEach(function (v) { io.observe(v); });
})();
