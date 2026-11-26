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
