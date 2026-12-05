/* 199°F Cafe: a small photo next to every dish that has one, on the menu page (.dish-row)
   and in the home page menu (.item). Keeps up with the menu page re-rendering. */
(function () {
  "use strict";
  var PHOTOS = {
    "Cappuccino": ["199f/cappuccino.webp", "A cappuccino with 199°F drawn in the foam"],
    "Latte": ["commune/latte-art.webp", "Two coffees in blue cups with latte art"],
    "Classic Mint Mojito": ["commune/mojito-glass.webp", "A mint mojito with lime and crushed ice"],
    "Oreo Shake": ["199f/oreo-shake-glass.webp", "An Oreo shake topped with ice cream and an Oreo biscuit"],
    "Plain Pizza": ["199f/plain-pizza.webp", "A plain cheese pizza in a skillet"],
    "Veg Pizza": ["199f/veg-pizza.webp", "A veg pizza with peppers and onion in a skillet"],
    "Red Pasta": ["commune/red-sauce-penne.webp", "Red sauce penne with basil and cheese"],
    "White Sauce Pasta": ["commune/white-sauce-penne.webp", "White sauce penne with olives and garlic bread"],
    "Gravy Manchurian": ["199f/manchurian.webp", "Gravy manchurian with onion rings in a white bowl"],
    "Chowmein": ["199f/chowmein.webp", "A bowl of chowmein with onion rings"],
    "Salted Fries": ["199f/fries.webp", "A bowl of salted fries"],
    "Thread Paneer": ["199f/thread-paneer.webp", "Crispy thread paneer sticks with two dips"],
    "Brownie": ["commune/brownie-ice-cream.webp", "A walnut brownie with vanilla ice cream and chocolate sauce"],
    "Aglio Olio": ["commune/aglio-olio.webp", "Spaghetti with vegetables and microgreens, with garlic toast"],
    "Steamed Momos": ["commune/steamed-momos.webp", "Steamed momos with salad and a red chutney"],
    "Momos Two Ways": ["commune/momos-two-ways.webp", "Steamed and fried momos with chutney"],
    "Chilli Fries": ["commune/chilli-fries.webp", "Chilli fries tossed with peppers and spring onion"],
    "Paneer Steak": ["commune/paneer-steak.webp", "Grilled paneer on rice in a creamy tomato sauce"],
    "Rice Bowl": ["commune/rice-pasta-bowl.webp", "A bowl of vegetable rice with garlic toast and salad"],
    "Fruit Platter": ["commune/fruit-platter.webp", "A platter of sliced fresh fruit"]
  };

  function thumb(name) {
    var p = PHOTOS[name];
    if (!p) return null;
    var wrap = document.createElement("span");
    wrap.className = "dish-thumb";
    var img = document.createElement("img");
    img.src = "./photos/" + p[0];
    img.alt = p[1];
    img.loading = "lazy";
    img.width = 96; img.height = 96;
    wrap.appendChild(img);
    return wrap;
  }

  function apply() {
    // menu page rows (React)
    document.querySelectorAll(".dish-row:not([data-thumb])").forEach(function (row) {
      row.dataset.thumb = "1";
      var n = row.querySelector(".dish-name");
      if (!n) return;
      var name = (n.firstChild && n.firstChild.nodeType === 3 ? n.firstChild.data : n.textContent).replace(/,\s*a guest favourite$/i, "").trim();
      var t = thumb(name);
      if (t) { row.classList.add("has-thumb"); row.insertBefore(t, row.firstChild); }
    });
    // home page menu rows
    document.querySelectorAll(".item:not([data-thumb])").forEach(function (row) {
      row.dataset.thumb = "1";
      var n = row.querySelector(".item-name");
      var t = n && thumb(n.textContent.trim());
      if (t) { row.classList.add("has-thumb"); row.insertBefore(t, row.firstChild); }
    });
  }

  function start() {
    apply();
    var root = document.getElementById("root");
    if (root) {
      var pending = false;
      new MutationObserver(function () {
        if (pending) return;
        pending = true;
        setTimeout(function () { pending = false; apply(); }, 30);
      }).observe(root, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
