/* One-page portfolio behavior: scroll reveal, active nav link, progress bar,
   typed job titles, education collapse, project dialogs, mobile menu. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Scroll reveal ---------- */
  // Children of [data-stagger] get a growing delay so they appear one after another.
  $$("[data-stagger]").forEach(function (group) {
    var step = parseFloat(group.getAttribute("data-stagger")) || 0.1;
    $$("[data-reveal]", group).forEach(function (el, i) {
      el.style.setProperty("--d", (i * step).toFixed(2) + "s");
    });
  });

  var items = $$("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- Nav: solid background, active link, progress bar, back to top ---------- */
  var nav = $(".nav");
  var bar = $("#progress");
  var toTop = $(".to-top");
  var links = $$(".nav-links a");
  var sections = links.map(function (a) { return $(a.getAttribute("href")); }).filter(Boolean);

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle("scrolled", y > 40);
    toTop.classList.toggle("show", y > 600);
    if (bar && max > 0) bar.style.transform = "scaleX(" + Math.min(1, y / max).toFixed(4) + ")";

    // active section = the last one whose top has passed the middle of the nav area
    var current = sections[0];
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= 140) current = s; });
    if (max > 0 && y >= max - 4) current = sections[sections.length - 1];
    var activeLink = null;
    links.forEach(function (a) {
      var on = current && a.getAttribute("href") === "#" + current.id;
      a.setAttribute("aria-current", on ? "true" : "false");
      if (on) activeLink = a;
    });
    moveMarker(activeLink);
  }

  // slide the highlight marker in the sidebar to the active tab
  var marker = $(".nav-ind");
  function moveMarker(link) {
    if (!marker || !link) return;
    var li = link.parentNode;
    marker.style.height = link.offsetHeight + "px";
    marker.style.transform = "translateY(" + li.offsetTop + "px)";
    marker.style.opacity = "1";
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $(".menu-btn");
  var menu = $(".nav-links");
  function closeMenu() { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.forEach(function (a) { a.addEventListener("click", closeMenu); });

  /* ---------- Typed job titles in the hero ---------- */
  var typed = $("#typed");
  if (typed) {
    var words = (typed.getAttribute("data-words") || "").split("|").filter(Boolean);
    if (reduce || words.length < 2) {
      typed.textContent = words[0] || "";
    } else {
      var w = 0, c = 0, deleting = false;
      (function tick() {
        var word = words[w];
        typed.textContent = word.slice(0, c);
        var delay = deleting ? 45 : 85;
        if (!deleting && c === word.length) { deleting = true; delay = 1500; }
        else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
        c += deleting ? -1 : 1;
        setTimeout(tick, delay);
      })();
    }
  }

  /* ---------- Education: collapsible coursework ---------- */
  $$(".collapse-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      panel.classList.toggle("open", !open);
    });
  });

  /* ---------- Project detail dialogs ---------- */
  function openDialog(d) {
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }
  function closeDialog(d) {
    if (typeof d.close === "function") d.close(); else d.removeAttribute("open");
    document.body.style.overflow = "";
  }

  $$("[data-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = document.getElementById(btn.getAttribute("data-open"));
      if (d) openDialog(d);
    });
  });

  $$("dialog.proj").forEach(function (d) {
    d.addEventListener("click", function (e) { if (e.target === d) closeDialog(d); });   // click on backdrop
    d.addEventListener("close", function () { document.body.style.overflow = ""; });
    $$("[data-close]", d).forEach(function (b) { b.addEventListener("click", function () { closeDialog(d); }); });
  });
})();
