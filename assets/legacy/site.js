/* 199°F Cafe homepage: interactions and scroll animations.
   Uses GSAP + ScrollTrigger for animation and Lenis for smooth scrolling. */
(function () {
  "use strict";

  var root = document.documentElement;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  var hasGsap = !!(window.gsap && window.ScrollTrigger);
  var motion = root.classList.contains("motion") && hasGsap;
  if (!motion) root.classList.remove("motion");

  /* ---------- Things that work without animation ---------- */

  // Mobile navigation
  var toggle = $(".nav-toggle");
  var nav = $("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  // Open / closed status, using Solan time (IST). Hours differ on Monday and Tuesday.
  (function status() {
    var el = $(".hero-status");
    if (!el) return;
    var now = new Date();
    var ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
    var mins = ist.getHours() * 60 + ist.getMinutes(), day = ist.getDay();
    var H = [[600, 1305], [660, 1290], [660, 1320], [600, 1305], [600, 1305], [600, 1305], [600, 1305]];
    function t(m) { var h = Math.floor(m / 60), n = m % 60; return (h % 12 || 12) + (n ? ":" + (n < 10 ? "0" : "") + n : "") + (h < 12 ? " am" : " pm"); }
    var open = mins >= H[day][0] && mins < H[day][1];
    el.classList.toggle("is-open", open);
    el.lastChild.textContent = open ? "Open now, until " + t(H[day][1])
      : mins < H[day][0] ? "Closed now, opens at " + t(H[day][0]) : "Closed now, opens tomorrow at " + t(H[(day + 1) % 7][0]);
  })();

  // Lightbox for every real photo on the page
  var lightbox = $(".lightbox");
  var lbImg = lightbox && $("img", lightbox);
  var lbCap = lightbox && $(".lightbox-caption", lightbox);
  var lastFocus = null;
  function openLightbox(img) {
    if (!lightbox) return;
    lastFocus = document.activeElement;
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    $(".lightbox-close", lightbox).focus();
    if (motion) gsap.fromTo(lbImg, { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" });
  }
  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    if (lastFocus) lastFocus.focus();
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) { if (e.target !== lbImg) closeLightbox(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });
  }
  var zoomables = $$(".gallery-card, .room-photo, .room-arch, .step-photo, .dish-photo, .rail-photo");
  zoomables.forEach(function (fig) {
    var img = $("img", fig);
    if (!img) return;
    // the photo itself is the button (a <figure> can't be one)
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Open photo: " + img.alt);
    fig.addEventListener("click", function () { openLightbox(img); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(img); }
    });
  });
  // room-photo is a listitem; keep that role for the list semantics
  $$(".room-photo").forEach(function (f) { f.setAttribute("role", "listitem"); });

  // Hero slideshow (crossfade between real photos of the room)
  var slides = $$(".hero-slide");
  var slideIndex = 0;
  function nextSlide() {
    var cur = slides[slideIndex];
    slideIndex = (slideIndex + 1) % slides.length;
    var nxt = slides[slideIndex];
    if (motion) {
      gsap.set(nxt, { zIndex: 2, opacity: 0, scale: 1.12 });
      gsap.set(cur, { zIndex: 1 });
      gsap.to(nxt, { opacity: 1, duration: 1.4, ease: "power2.inOut" });
      gsap.to(nxt, { scale: 1, duration: 6.5, ease: "none" });
      gsap.to(cur, { opacity: 0, duration: 1.4, delay: 0.2, ease: "power2.inOut" });
    } else {
      cur.classList.remove("is-active");
      nxt.classList.add("is-active");
    }
  }
  if (slides.length > 1) setInterval(nextSlide, 8000);

  // Find us: show the photo for the step you're reading
  var findPhotos = $$(".find-photo");
  var findDots = $$(".find-dots span");
  var routeSteps = $$(".route-steps li");
  function setRouteStep(i) {
    routeSteps.forEach(function (li, n) { li.classList.toggle("is-reached", n <= i); });
    findPhotos.forEach(function (f, n) { f.classList.toggle("is-active", n === i); });
    findDots.forEach(function (d, n) { d.classList.toggle("is-active", n === i); });
  }

  if (!motion) {
    setRouteStep(0);
    // Without GSAP, still advance the route photos with IntersectionObserver
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) setRouteStep(routeSteps.indexOf(en.target));
        });
      }, { rootMargin: "-45% 0px -45% 0px" });
      routeSteps.forEach(function (li) { io.observe(li); });
    }
    return;
  }

  /* ---------- Motion ---------- */

  gsap.registerPlugin(ScrollTrigger);
  root.classList.add("has-motion");

  // Smooth scrolling
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"], a[href^="./#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href").replace("./", "");
        var target = id.length > 1 && $(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: id === "#top" ? 0 : -8 });
        history.replaceState(null, "", id);
      });
    });
  }

  // Scroll progress bar
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.body.appendChild(bar);
  gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  // Header hides on the way down, returns on the way up
  var header = $(".site-header");
  ScrollTrigger.create({
    start: 120,
    end: "max",
    onUpdate: function (self) {
      if (nav && nav.classList.contains("is-open")) return;
      header.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 200);
    }
  });

  // Split section headings into words for a staggered rise
  $$("main h2").forEach(function (h) {
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute("aria-label", h.textContent.trim());
    h.innerHTML = words.map(function (w) {
      return '<span class="split-word" aria-hidden="true"><span>' + w + "</span></span>";
    }).join(" ");
    gsap.from($$(".split-word > span", h), {
      yPercent: 110, rotate: 4, duration: 1, ease: "power4.out", stagger: 0.06,
      scrollTrigger: { trigger: h, start: "top 85%" }
    });
  });

  // Supporting copy fades up
  $$(".gallery-head p, .menu-head p, .room-grid p, .solan-copy p, .reviews-head .text-link, .facts li, .visit-details div, .find-actions, .menu-more").forEach(function (el) {
    gsap.from(el, { y: 28, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
  });

  // Ornaments: draw the line, pop the heart
  $$(".ornament").forEach(function (o) {
    var heart = $(".ornament-heart", o);
    gsap.set(heart, { scale: 0, opacity: 1, transformOrigin: "50% 50%" });
    var tl = gsap.timeline({ scrollTrigger: { trigger: o, start: "top 85%" } });
    tl.to($$(".ornament-line", o), { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" })
      .to(heart, { scale: 1, duration: 0.7, ease: "back.out(3)" }, "-=0.5")
      .to(heart, { scale: 1.18, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" });
  });

  // Pahari pattern bands unroll
  $$(".topi-band").forEach(function (b) {
    gsap.to(b, { clipPath: "inset(0 0% 0 0)", duration: 1.6, ease: "power3.inOut", scrollTrigger: { trigger: b, start: "top 95%" } });
  });

  /* Intro + hero */
  // When the opening animation (intro.js) is playing, the hero waits for its curtain
  var waitForIntro = !!window.F199_HERO_WAIT;
  var intro = gsap.timeline({ defaults: { ease: "power4.out" }, paused: waitForIntro });
  window.F199_playHero = function () { intro.play(); };
  if (waitForIntro) setTimeout(window.F199_playHero, 6500);
  intro
    .to(".hero-slides", { clipPath: "inset(0% 0 0 0 round 999px 999px 28px 28px)", duration: 1.4 })
    .fromTo(".hero-slide.is-active", { scale: 1.25 }, { scale: 1, duration: 2.2, ease: "power3.out" }, "<")
    .to(".hero-arch-ring", { opacity: 1, duration: 1 }, "<0.4")
    .to(".hero-title .line > span", { y: 0, yPercent: 0, duration: 1.2, stagger: 0.12 }, "<-0.2")
    .fromTo(".hero-polaroid", { opacity: 0, y: -120, rotate: function (i) { return [-30, 25, -20][i]; } },
      { opacity: 1, y: 0, rotate: 0, duration: 1.3, stagger: 0.14, ease: "bounce.out" }, "<0.1")
    .fromTo(".hero-badge", { opacity: 0, scale: 0, rotate: -180 }, { opacity: 1, scale: 1, rotate: 0, duration: 1, ease: "back.out(2)" }, "<0.5")
    // the degree ring in "199°F" turns into place last, like a dial settling
    .fromTo(".hero-title .deg", { scale: 0, rotate: -270 }, { scale: 1, rotate: 0, duration: 1, ease: "back.out(2.4)" }, 0.75);
  slides.forEach(function (s, i) { if (i) gsap.set(s, { opacity: 0 }); });

  // Polaroids follow the mouse a little
  // (no idle bobbing or spinning: the page stays calm until you move)
  var heroMedia = $(".hero-media");
  if (heroMedia && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    var movers = $$("[data-depth]", heroMedia).map(function (el) {
      var d = +el.getAttribute("data-depth");
      return {
        x: gsap.quickTo(el, "x", { duration: 1, ease: "power3" }),
        r: gsap.quickTo(el, "rotationY", { duration: 1, ease: "power3" }),
        d: d
      };
    });
    var arch = gsap.quickTo(".hero-arch", "x", { duration: 1.2, ease: "power3" });
    window.addEventListener("mousemove", function (e) {
      var nx = e.clientX / innerWidth - 0.5;
      movers.forEach(function (m) { m.x(nx * m.d); m.r(nx * m.d * 0.3); });
      arch(nx * -12);
    });
  }
  // Hero drifts away as you scroll out
  gsap.to(".hero-media", { yPercent: 18, opacity: 0.4, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero-copy", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* Marquee: loops forever and speeds up / reverses with your scroll */
  var track = $(".marquee-track");
  if (track) {
    var loop = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
    var dir = 1;
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: function (self) {
        var v = self.getVelocity();
        if (self.direction !== dir) { dir = self.direction; }
        gsap.to(loop, { timeScale: dir * Math.min(1 + Math.abs(v) / 300, 6), duration: 0.2, overwrite: true });
        gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, overwrite: false });
      }
    });
  }

  /* Gallery: reveal, parallax columns, tilt on hover */
  $$(".gallery-card").forEach(function (card) {
    var img = $("img", card);
    gsap.fromTo(card, { clipPath: "inset(18% 8% 18% 8% round 22px)", opacity: 0.2 },
      { clipPath: "inset(0% 0% 0% 0% round 22px)", opacity: 1, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 92%" } });
    gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
  });
  ScrollTrigger.matchMedia({
    "(min-width: 900px)": function () {
      $$(".gallery-col").forEach(function (col) {
        var speed = parseFloat(col.getAttribute("data-gallery-speed")) || 0;
        gsap.fromTo(col, { y: -speed * 600 }, { y: speed * 600, ease: "none", scrollTrigger: { trigger: ".gallery-grid", start: "top bottom", end: "bottom top", scrub: true } });
      });
    }
  });
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    $$(".gallery-card, .room-photo, .review-card").forEach(function (card) {
      var rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
      var ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
      gsap.set(card, { transformPerspective: 900 });
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
      });
      card.addEventListener("mouseleave", function () { rx(0); ry(0); });
    });
  }

  /* Menu: pinned horizontal rail on wide screens */
  var menuSection = $(".menu");
  var stage = $(".menu-stage");
  var menuTrack = $(".menu-track");
  var panels = $$(".menu-panel");
  var steps = $$(".step");
  var fills = $$(".step-fill");
  ScrollTrigger.matchMedia({
    "(min-width: 900px)": function () {
      menuSection.classList.add("has-rail");
      var distance = function () { return menuTrack.scrollWidth - innerWidth; };
      var st;
      var tween = gsap.to(menuTrack, {
        x: function () { return -distance(); },
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: function () { return "+=" + distance(); },
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: update,
          onRefresh: function (self) { st = self; update(self); }
        }
      });
      st = tween.scrollTrigger;
      function update(self) {
        var p = self.progress * (panels.length - 1);
        var current = Math.round(p);
        panels.forEach(function (panel, i) {
          var d = i - p;
          var focus = Math.max(0, 1 - Math.abs(d));
          panel.style.setProperty("--focus", focus.toFixed(3));
          var dishImg = $(".dish-photo img", panel);
          if (dishImg) gsap.set(dishImg, { rotate: d * 40, scale: 0.85 + 0.15 * focus });
          var rail = $(".rail-photo", panel);
          if (rail) gsap.set(rail, { x: d * -90, y: Math.abs(d) * 30 });
        });
        stage.style.setProperty("--stage-colour", panels[current].style.getPropertyValue("--panel"));
        steps.forEach(function (s, i) {
          s.classList.toggle("is-current", i === current);
          s.classList.toggle("is-reached", i <= current);
        });
        fills.forEach(function (f, i) { f.style.transform = "scaleX(" + Math.min(1, Math.max(0, p - i)) + ")"; });
      }
      steps.forEach(function (s, i) {
        s.onclick = function () {
          if (!st) return;
          var y = st.start + (st.end - st.start) * (i / (panels.length - 1));
          if (lenis) lenis.scrollTo(y, { duration: 1.4 }); else window.scrollTo({ top: y, behavior: "smooth" });
        };
      });
      return function () {
        menuSection.classList.remove("has-rail");
        steps.forEach(function (s) { s.onclick = null; });
        panels.forEach(function (panel) {
          panel.style.removeProperty("--focus");
          gsap.set($$(".dish-photo img, .rail-photo", panel), { clearProps: "all" });
        });
      };
    },
    "(max-width: 899px)": function () {
      panels.forEach(function (panel) {
        gsap.from(panel, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: panel, start: "top 88%" } });
        gsap.fromTo($(".dish-photo img", panel), { rotate: -50, scale: 0.7 }, { rotate: 0, scale: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "center center", scrub: true } });
      });
    }
  });

  /* Room: arched windows rise, photos inside drift */
  gsap.from(".room-arch", { yPercent: 40, opacity: 0, duration: 1.4, stagger: 0.15, ease: "power4.out", scrollTrigger: { trigger: ".room-art-wrap", start: "top 75%" } });
  $$(".room-arch img").forEach(function (img, i) {
    gsap.fromTo(img, { yPercent: -16 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".room-art-wrap", start: "top bottom", end: "bottom top", scrub: true } });
  });
  // Prints scattered on a table: each photo settles at its own angle and height, not in a straight line
  var ROOM_ANGLE = [-7, 5, -3, 8, -5, 4], ROOM_Y = [10, 48, -14, 30, -6, 40];
  $$(".room-photo").forEach(function (p, i) {
    var up = p.getAttribute("data-room-photo") === "up";
    var end = { y: ROOM_Y[i % 6], rotate: ROOM_ANGLE[i % 6] };
    gsap.fromTo(p, { y: up ? 140 : -60, rotate: ROOM_ANGLE[i % 6] * -2.2, opacity: 0 },
      { y: end.y, rotate: end.rotate, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: ".room-photos", start: "top 95%", end: "top 45%", scrub: 1 } });
    // On hover the print straightens and lifts above its neighbours
    p.addEventListener("mouseenter", function () { p.style.zIndex = 5; gsap.to(p, { rotate: 0, y: end.y - 14, scale: 1.05, duration: 0.5, ease: "power3.out", overwrite: "auto" }); });
    p.addEventListener("mouseleave", function () { gsap.to(p, { rotate: end.rotate, y: end.y, scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto", onComplete: function () { p.style.zIndex = ""; } }); });
  });

  /* Reviews: cards lift in */
  gsap.from(".review-row", { x: function (i) { return i ? 160 : -160; }, opacity: 0, duration: 1.4, ease: "power3.out", stagger: 0.15, scrollTrigger: { trigger: ".reviews", start: "top 70%" } });

  /* Solan: deep parallax and the painting floats up */
  gsap.fromTo(".solan-photo img", { yPercent: -14, scale: 1.12 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger: { trigger: ".solan", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.fromTo(".miniature", { y: 140, rotate: -9 }, { y: -20, rotate: -1.5, ease: "none", scrollTrigger: { trigger: ".solan-body", start: "top bottom", end: "bottom 30%", scrub: true } });

  /* Find us: step through the route */
  setRouteStep(0);
  routeSteps.forEach(function (li, i) {
    ScrollTrigger.create({
      trigger: li, start: "top 55%", end: "bottom 55%",
      onEnter: function () { setRouteStep(i); },
      onEnterBack: function () { setRouteStep(i); }
    });
    gsap.from($(".route-number", li), { scale: 0, rotate: -90, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: li, start: "top 80%" } });
    var sp = $(".step-photo img", li);
    if (sp) gsap.fromTo(sp, { clipPath: "inset(0 100% 0 0 round 16px)" }, { clipPath: "inset(0 0% 0 0 round 16px)", duration: 1.3, ease: "power3.inOut", scrollTrigger: { trigger: sp, start: "top 85%" } });
  });
  gsap.from(".find-photos", { scale: 0.85, opacity: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".find-grid", start: "top 70%" } });

  /* Footer logo spins in */
  gsap.from(".footer-logo", { rotate: -200, scale: 0.4, opacity: 0, duration: 1.4, ease: "back.out(1.4)", scrollTrigger: { trigger: ".footer", start: "top 90%" } });

  /* (buttons stay still under the mouse) */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {

    /* Custom cursor */
    var cursor = $(".cursor");
    var cx = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
    var cy = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
    window.addEventListener("mousemove", function (e) { cx(e.clientX); cy(e.clientY); });
    document.addEventListener("mouseover", function (e) {
      var t = e.target;
      cursor.classList.toggle("is-view", !!t.closest(".gallery-card, .room-photo, .room-arch, .step-photo, .dish-photo, .rail-photo"));
      cursor.classList.toggle("is-link", !!t.closest("a, button") && !cursor.classList.contains("is-view"));
    });
    document.addEventListener("mouseleave", function () { gsap.to(cursor, { opacity: 0, duration: 0.2 }); });
    document.addEventListener("mouseenter", function () { gsap.to(cursor, { opacity: 1, duration: 0.2 }); });
  }

  // Recalculate once all photos have loaded (heights change)
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
