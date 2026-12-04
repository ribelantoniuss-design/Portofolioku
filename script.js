var roles = ["Mahasiswa", "Relawan KSR PMI", "Aktivis Organisasi"],
  ri = 0,
  ci = 0,
  del = false,
  el = document.getElementById("ty");
(function tick() {
  var w = roles[ri];
  ci += del ? -1 : 1;
  el.textContent = w.slice(0, ci);
  var t = del ? 40 : 90;
  if (!del && ci === w.length) {
    del = true;
    t = 1400;
  } else if (del && ci === 0) {
    del = false;
    ri = (ri + 1) % roles.length;
    t = 300;
  }
  setTimeout(tick, t);
})();
var io = new IntersectionObserver(
  function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        e.target.querySelectorAll("[data-n]").forEach(function (c) {
          var n = +c.dataset.n,
            i = 0;
          var iv = setInterval(function () {
            c.textContent = ++i;
            if (i >= n) clearInterval(iv);
          }, 180);
        });
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll(".rv,.it").forEach(function (e, i) {
  e.style.transitionDelay = (i % 4) * 90 + "ms";
  io.observe(e);
});
var tl = document.getElementById("tl"),
  fl = document.getElementById("fill");
addEventListener("scroll", function () {
  var r = tl.getBoundingClientRect(),
    p = (innerHeight * 0.6 - r.top) / r.height;
  fl.style.height = Math.max(0, Math.min(1, p)) * 100 + "%";
});
["#e8a317", "#6ee7b7", "#f472b6", "#60a5fa"].forEach(function (c, i) {
  var d = document.createElement("div");
  d.className = "cur";
  d.style.color = c;
  document.body.appendChild(d);
  var a = Math.random() * 6,
    s = 0.004 + Math.random() * 0.004;
  (function mv() {
    a += s;
    d.style.left = 50 + 40 * Math.sin(a * 1.3 + i) + "vw";
    d.style.top = 50 + 38 * Math.cos(a + i * 2) + "vh";
    requestAnimationFrame(mv);
  })();
});
function route() {
  var h = location.hash.slice(1),
    a = document.getElementById("v-" + h),
    m = document.getElementById("main"),
    d = document.getElementById("detail");
  document.querySelectorAll(".proj").forEach(function (p) {
    p.hidden = true;
  });
  if (a) {
    a.hidden = false;
    m.hidden = true;
    d.hidden = false;
    scrollTo(0, 0);
  } else {
    d.hidden = true;
    m.hidden = false;
    var t = h && document.getElementById(h);
    if (t) t.scrollIntoView();
  }
}
addEventListener("hashchange", route);
route();
