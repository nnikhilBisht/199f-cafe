/* 199°F Cafe: quiet finishing animations on the home page.
   - Menu cards: the brass frame draws in, the numeral settles, dishes slide in.
   - Booking: the photo wipes up, the form fields arrive one after another.
   - Reviews: "4.8" and "200" count up when the heading comes into view.
   Everything is driven by IntersectionObserver + CSS transitions, and nothing
   runs when the visitor prefers reduced motion. */
(function () {
  "use strict";
  var root = document.documentElement;
  if (!root.classList.contains("motion") || !("IntersectionObserver" in window)) return;
  root.classList.add("fx");

  // Stagger order for the booking form
  var parts = document.querySelectorAll(".book-form > *");
  for (var i = 0; i < parts.length; i++) parts[i].style.setProperty("--i", i);

  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-shown"); reveal.unobserve(en.target); }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll(".menu-panel, .book-form, .book-photo, .map-frame").forEach(function (el) { reveal.observe(el); });

  // Count the rating up from zero
  var h = document.getElementById("reviews-title");
  if (h) {
    var nums = [];
    h.querySelectorAll("span").forEach(function (s) {
      if (s.children.length) return;
      var m = /^(\d+(?:\.\d+)?)(\D*)$/.exec(s.textContent.trim());
      if (m) nums.push({ el: s, to: parseFloat(m[1]), dp: (m[1].split(".")[1] || "").length, tail: m[2] });
    });
    nums.forEach(function (n) { n.el.style.fontVariantNumeric = "tabular-nums"; });
    var counted = false;
    new IntersectionObserver(function (entries, obs) {
      if (counted || !entries[0].isIntersecting) return;
      counted = true; obs.disconnect();
      var t0 = performance.now(), dur = 1600;
      (function tick(now) {
        var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        nums.forEach(function (n) { n.el.textContent = (n.to * e).toFixed(n.dp) + n.tail; });
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }, { threshold: 0.6 }).observe(h);
  }
})();
