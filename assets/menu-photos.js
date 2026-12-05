/* 199°F Cafe menu page: swap each drawn dish for a real photo from the cafe, and keep it
   swapped if the menu re-renders (search and filters rebuild the sections). */
(function () {
  var photos = {
    "coffee-tea": ["cappuccino.webp", "A cappuccino with 199°F drawn in the milk foam"],
    "cold-drinks": ["table-drinks.webp", "An iced drink on a table at the cafe", "Photo: Harsh Goyal, via Google Maps"],
    "pizza-pasta": ["plain-pizza.webp", "A cheese pizza with fresh basil in a skillet"],
    "chinese": ["chowmein.webp", "A bowl of chowmein with onion rings and green peppers"],
    "snacks": ["thread-paneer.webp", "Crispy thread paneer sticks with two dips"],
    "plates-bowls": ["../commune/paneer-steak.webp", "Grilled paneer on rice in a creamy tomato sauce with vegetables"],
    "bakery": ["chocolate-dessert.webp", "A chocolate dessert at the cafe", "Photo: Divesh Verma, via Google Maps"]
  };
  var seen = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("is-in"); seen.unobserve(e.target); }
    });
  }, { threshold: 0.3 }) : null;
  function swap() {
    var arts = document.querySelectorAll(".menu-category .category-art");
    for (var i = 0; i < arts.length; i++) {
      var art = arts[i];
      if (art.querySelector(".category-dish-photo")) continue;
      var section = art.closest(".menu-category");
      var p = section && photos[section.id];
      if (!p) continue;
      var img = document.createElement("img");
      img.className = "category-dish-photo";
      img.src = "./photos/199f/" + p[0];
      img.alt = p[1];
      img.loading = "lazy";
      art.insertBefore(img, art.firstChild);
      if (p[2]) {
        var credit = document.createElement("p");
        credit.className = "category-photo-credit";
        credit.textContent = p[2];
        art.appendChild(credit);
      }
      if (seen) seen.observe(img); else img.classList.add("is-in");
    }
  }
  function start() {
    swap();
    new MutationObserver(swap).observe(document.getElementById("root") || document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
