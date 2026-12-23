/* December holiday card: shows once per visit on the homepage */
(function () {
  var p = document.querySelector(".xpop"); if (!p) return;
  var seen = false; try { seen = sessionStorage.getItem("santos-xpop") === "1"; } catch (e) {}
  if (seen) { p.remove(); return; }
  var introRuns = !document.documentElement.classList.contains("intro-seen");
  function open() { p.hidden = false; requestAnimationFrame(function () { p.classList.add("on"); }); try { sessionStorage.setItem("santos-xpop", "1"); } catch (e) {} }
  function close() { p.classList.remove("on"); setTimeout(function () { p.remove(); }, 600); }
  setTimeout(open, introRuns ? 4400 : 1000);
  p.addEventListener("click", function (e) { if (e.target === p || e.target.closest(".tk-x") || e.target.closest(".tk-b")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  var im = p.querySelectorAll(".tk-arch img"), i = 0;
  if (im.length > 1) setInterval(function () { im[i].classList.remove("on"); i = (i + 1) % im.length; im[i].classList.add("on"); }, 3500);
})();
