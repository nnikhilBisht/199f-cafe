/* 199°F Cafe: opening animation (see intro.css).
   Plays once per browser tab (add ?intro to the address to see it again).
   Any click, key, scroll or touch fast-forwards it. */
(function () {
  "use strict";
  var root = document.documentElement;
  var el = document.querySelector(".intro");
  if (!el) return;
  if (!root.classList.contains("intro-on") || !window.gsap) {
    root.classList.remove("intro-on");
    el.parentNode.removeChild(el);
    return;
  }
  el.classList.add("is-live");
  try { sessionStorage.setItem("f199-intro", "1"); } catch (e) {}

  // The home page waits for the curtain before its own entrance plays
  window.F199_HERO_WAIT = true;
  var heroStarted = false;
  function startHero() {
    if (heroStarted) return;
    heroStarted = true;
    if (window.F199_playHero) window.F199_playHero();
  }

  var q = function (s) { return el.querySelectorAll(s); };
  var num = el.querySelector(".intro-num");
  var temp = { t: 32 };

  var tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finish });
  tl.to(el.querySelector(".intro-core"), { opacity: 1, scale: 1, duration: 0.6 })
    .to(q(".intro-tick"), { opacity: 1, duration: 0.4, stagger: 0.007 }, "<")
    .to(el.querySelector(".intro-hint"), { opacity: 1, duration: 0.6 }, "<0.3")
    // Heat the water: 32°F to 199°F while the dial fills
    .to(temp, {
      t: 199, duration: 1.3, ease: "power2.inOut",
      onUpdate: function () { num.textContent = Math.round(temp.t); }
    }, "-=0.35")
    .to(el.querySelector(".dial-fill"), { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, "<")
    .to(el.querySelector(".intro-temp"), { color: "#f1d79c", duration: 1.3, ease: "power2.in" }, "<")
    // At temperature: the label turns, steam rises
    .to(el.querySelector(".intro-label-a"), { yPercent: -100, duration: 0.45, ease: "power3.inOut" })
    .to(el.querySelector(".intro-label-b"), { yPercent: -100, duration: 0.45, ease: "power3.inOut" }, "<")
    .to(el.querySelector(".intro-temp"), { scale: 1.05, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.inOut" }, "<")
    .to(q(".intro-steam path"), { strokeDashoffset: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power2.out" }, "<")
    .to(q(".intro-steam path"), { y: -12, opacity: 0, duration: 0.5, ease: "power1.in" })
    // Out: the dial lifts away, a brass seam draws across, and the screen parts
    .to(el.querySelector(".intro-core"), { opacity: 0, y: -16, duration: 0.45, ease: "power2.in" }, "<0.1")
    .to(el.querySelector(".intro-hint"), { opacity: 0, duration: 0.3 }, "<")
    .to(el.querySelector(".intro-seam"), { scaleX: 1, duration: 0.5, ease: "power3.inOut" }, "<0.15")
    .call(startHero)
    .to(el.querySelector(".intro-top"), { yPercent: -100, duration: 1, ease: "power4.inOut" }, "+=0.02")
    .to(el.querySelector(".intro-bottom"), { yPercent: 100, duration: 1, ease: "power4.inOut" }, "<")
    .to(el.querySelector(".intro-seam"), { opacity: 0, duration: 0.35 }, "<");

  // The page can be used as soon as the curtain starts to part
  tl.call(function () { root.classList.remove("intro-on"); el.style.pointerEvents = "none"; }, null, "-=0.9");

  function finish() {
    startHero();
    root.classList.remove("intro-on");
    if (el.parentNode) el.parentNode.removeChild(el);
    ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (t) { window.removeEventListener(t, hurry); });
  }
  function hurry() { tl.timeScale(4); }
  ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (t) { window.addEventListener(t, hurry, { passive: true }); });
})();
