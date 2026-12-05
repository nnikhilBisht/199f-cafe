/* Home page food photos: each one drops onto the "table" as it scrolls into view. */
(function () {
  "use strict";
  var list = document.querySelector(".prints");
  if (!list || !("IntersectionObserver" in window)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  list.classList.add("js-reveal");
  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.style.setProperty("--d", n++);
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  list.querySelectorAll(".print").forEach(function (p) { io.observe(p); });
})();

/* Floating "Book a table" button: appears once you scroll past the first screen, hides near the booking form and the footer */
(function () {
  "use strict";
  var pill = document.querySelector(".cf-book-pill"), book = document.getElementById("book"), find = document.getElementById("find");
  if (!pill || !book) return;
  var nearBook = false, ticking = false;
  function update() {
    ticking = false;
    var past = window.scrollY > window.innerHeight * 0.9;
    var findTop = find ? find.getBoundingClientRect().top : Infinity;
    var on = past && !nearBook && findTop > window.innerHeight * 0.6;
    pill.classList.toggle("is-on", on);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { nearBook = es[0].isIntersecting; update(); }, { rootMargin: "20% 0px" }).observe(book);
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
