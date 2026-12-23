/* December festive intro: replaces the normal intro on the first page of a visit */
var SANTOS_FEST_MS = 0;
(function () {
  var f = document.getElementById("fest"); if (!f) return;
  var root = document.documentElement;
  if (root.classList.contains("intro-seen")) { f.remove(); return; }
  root.classList.add("intro-seen");            // main.js then skips the normal intro
  var gate = document.querySelector(".intro-gate");
  f.hidden = false;
  var c = f.querySelectorAll(".fc"), T = [], done = false;
  function at(ms, fn) { T.push(setTimeout(fn, ms)); }
  function end() {
    if (done) return; done = true; T.forEach(clearTimeout);
    f.classList.add("out");
    if (gate) gate.remove();
    document.querySelectorAll(".hero-arch, .page-hero .hero-media").forEach(function (m) { setTimeout(function () { m.classList.add("in"); }, 300); });
    setTimeout(function () { f.classList.add("gone"); }, 650);
    setTimeout(function () { f.remove(); }, 1400);
  }
  at(1900, function () { f.classList.add("cards"); });
  at(2050, function () { c[0].classList.add("show"); });
  at(2450, function () { c[1].classList.add("show"); });
  at(2850, function () { c[2].classList.add("show"); });
  at(3900, end);
  f.addEventListener("click", end);
  SANTOS_FEST_MS = 4600;
})();

/* December holiday card: shows once per visit on the homepage */
(function () {
  var p = document.querySelector(".xpop"); if (!p) return;
  var seen = false; try { seen = sessionStorage.getItem("santos-xpop") === "1"; } catch (e) {}
  if (seen) { p.remove(); return; }
  function open() { p.hidden = false; requestAnimationFrame(function () { p.classList.add("on"); }); try { sessionStorage.setItem("santos-xpop", "1"); } catch (e) {} }
  function close() { p.classList.remove("on"); setTimeout(function () { p.remove(); }, 600); }
  setTimeout(open, SANTOS_FEST_MS || 1000);
  p.addEventListener("click", function (e) { if (e.target === p || e.target.closest(".tk-x") || e.target.closest(".tk-b")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  var im = p.querySelectorAll(".tk-arch img"), i = 0;
  if (im.length > 1) setInterval(function () { im[i].classList.remove("on"); i = (i + 1) % im.length; im[i].classList.add("on"); }, 3500);
})();
