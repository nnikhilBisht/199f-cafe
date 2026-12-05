# 199°F Cafe, Solan: website

A website for **199°F Cafe**, a cafe on the ground floor of the SDC Commercial Complex, Mall Road, Solan (Himachal Pradesh), with big windows over the valley. The name comes from coffee: 199°F is within the range baristas brew at (195–205°F).

> **A student project.** This is not the official website of 199°F Cafe. The menu, prices, hours, phone number and most photos come from the cafe's public Zomato and Google Maps listings (December 2026). Ask the cafe before you publish it anywhere public.

- **Pages:** Home (`index.html`), Menu (`menu.html`), Not found (`404.html`)
- **Planned address:** https://nnikhilbisht.github.io/199f-cafe/ (not deployed yet)

![Home page](docs/screenshots/home.webp)

---

## Cafe details used on the site

| | |
| --- | --- |
| Address | Ground floor, SDC Commercial Complex (Sevi Darpan Complex), near St. Luke's Senior Secondary School, Mall Road, Solan, HP 173212 |
| Map pin | 30.9141578, 77.1053696 |
| Phone | +91 98165 84636 (from Zomato; also used for WhatsApp booking and orders) |
| Hours (Google Maps) | Wed–Sun 10 am–9:45 pm · Mon 11 am–9:30 pm · Tue 11 am–10 pm |
| Google rating | 4.8, from 214 reviews |
| Zomato | https://www.zomato.com/solan/199f-cafe-solan-locality/order |
| Menu | 65 dishes, all vegetarian; prices from Zomato, plus 7 signature plates priced at the cafe |

Zomato lists slightly different hours (11 am–9 pm). The site uses the Google Maps hours, which the cafe set itself.

---

## Design system

The visual and motion system is taken from [nyx.today](https://nyx.today/) (dark theme) and measured from the live site: colours, type sizes, button shape, cursor size and timings. It is applied to the cafe's own logo, photos and content.

| Role | Colour | Used for |
| --- | --- | --- |
| Background | `#000` | Page background |
| Surfaces | `#0a0a0a` / `#111` | Sections, cards, form fields |
| Text | `#f7f6f1` / `#e3e0d4`, muted `#8a8a82` | Headings, body text, small print |
| Violet | `#8079ff` | Cursor, focus rings, active states, prices on hover |
| Button gradient | `#8984ff` → `#8079ff` → `#4b1ed3` | Primary pill buttons, chosen options |
| Text gradient | `#8079ff` → `#ff8a5b` → `#8079ff` | The italic accent words in headings |
| Lavender / pink / blue | `#a98aed`, `#ef85ad`, `#8aa7e8` | Small labels, gradient lines, the crispy-corn card |
| Lines | `#3a3a35`, cream at 10% | Borders and dividers |

- **Type:** Montserrat 600 with tight tracking for headings (hero 84 px at 1440 px wide, sections about 64 px, as on NYX), Montserrat 400–500 for text, and Instrument Serif italic with the violet-to-coral gradient for accent words ("Brewed at **199°F** *in Solan.*").
- **Shapes:** pill buttons with an inner highlight and a violet glow, 22 px rounded cards, 14 px rounded photos, dark rounded form fields with a violet focus ring.
- **Photos:** a light, even grade on every photo (a touch more contrast, slightly lower saturation and brightness, a faint violet tint at the top) so they sit together on black without losing their colour.
- Every colour and font is a CSS variable on `:root` in `assets/home.css`; `assets/menu-theme.css` maps the menu page onto the same tokens.

**Logo:** a round plum badge with brass rings, rising steam, "CAFE", a gold "199°F" and "SOLAN". It was made for this project from the cafe's name (`brand/logo-source.html`). It is not the cafe's own logo.

---

## Features

### Opening animation: the water heats to 199°F
![Opening animation](docs/screenshots/opening.gif)

- A dial with 60 ticks fades in, then the temperature counts up from **0°F to 199°F** while a violet-to-coral arc fills the dial and each tick lights as the arc passes it. The number warms from cream to coral.
- At 199°F the label turns over from "Brewing" to "Brewed at 199°F", the number gives a small pulse and three wisps of steam rise.
- The dial lifts away, a line of light draws across the middle and the screen parts top and bottom like a curtain, straight into the hero's own entrance.
- About 5 seconds. Any click, key, scroll or tap fast-forwards it. It plays once per browser tab (add `?intro` to the address to see it again) and never plays when "reduce motion" is on. If JavaScript fails, CSS and an 8-second timer remove it (`assets/home.js`, `assets/home.css`).

### Motion (`assets/home.js`)
- **Flowing ribbons:** behind the hero and the closing statement, translucent bands made of many fine strands curve across the screen and slowly twist, drawn on a canvas in silver, blue-grey, violet and lavender. They only animate while on screen.
- **Hero:** the headline rises word by word, then the two lines drift apart sideways as you scroll, as on NYX.
- **3D photo showcase:** the section pins and 31 food and room photos fly out of the depth toward you, framed like prints with a caption bar. They are spread around the title on a golden-angle spiral, turn gently toward the centre, grow as they come closer and glide off past the edges of the screen while the scene turns slowly like a camera move (CSS `perspective` and `preserve-3d`, scrubbed by GSAP ScrollTrigger). The title stays flat on top so it is always readable, and the pointer tilts the scene a little. Dish photos show the menu price and a **+** button.

  ![3D photo showcase](docs/screenshots/showcase.webp)

- **Scroll reveals:** headings rise word by word (the gradient stays continuous across the words), text fades up, and photos open with a clip-path wipe. Room and hills photos have parallax.
- **Numbers** (4.8, 58, 7 days, ₹40, and the big 4.8 rating) count up the first time they are seen.
- **Signatures:** on wide screens the section pins and the six cards slide sideways as you scroll, with a progress line and a 01 / 06 counter. On phones they are a swipeable row.
- **Hover:** gradient underlines that draw in, buttons that glow, photo zoom, cards that tilt toward the pointer and pick up a violet border.
- Smooth scrolling (Lenis) and smooth anchor links that land below the header.
- With "reduce motion" the ribbons stand still, the showcase becomes a plain photo grid and nothing else moves. Without JavaScript every section is simply visible.

### Home page sections
1. **Navigation:** transparent at first, then a dark glass bar; hides when you scroll down and comes back when you scroll up. A "Book a table" button is always there. On phones it opens a full-screen menu.
2. **Hero:** "Brewed at 199°F in Solan." over the ribbons, a live **Open now / Closed** status in Indian time (per-day hours), buttons to book, see the menu and order on Zomato, and a rail of dish names.
3. **Inside 199°F:** the pinned 3D photo showcase with 31 photos: dishes (menu dishes carry their price and a +) and the room.
4. **The cafe:** what and where it is, with numbers (4.8 rating from 214 reviews, 58 dishes, open 7 days, menu from ₹40).
5. **The menu:** all **58 dishes** with prices and the cafe's own descriptions, in six tabs (keyboard arrows work), each with a **+** to add it to your order. White sauce pasta carries a "Guest favourite" tag. Links to the full menu page and Zomato.
6. **Signatures:** cappuccino, mojitos, pizza, white sauce pasta, Chinese and crispy corn, with prices from the menu (single-price dishes have a **+**).

**One order across both pages.** Every **+** on the home page and the menu page fills the same order (saved in the browser), so a dish added on the home page is already in the basket on the menu page, and the other way round. The basket opens in a side drawer, sends the order to the cafe on WhatsApp and links to Zomato for delivery; `menu.html#order` opens it directly.
7. **The room:** real photos of the windows, counter, mural, balcony and the sign at night, the cafe's facilities, and a guest quote. A full-width photo of the Solan hills follows.
8. **Reviews:** the 4.8 rating and seven short quotes from real Google reviews, with the reviewer's name as shown on Google. Nothing is made up.
9. **Find us:** address, the week's hours with today highlighted, phone, directions, a dark Google Map (full colour on hover) and a three-photo route.
10. **Reservations:** the booking form plus call and Zomato options.
11. **Closing statement:** "Discover the taste. Experience 199°F." over the ribbons, with book, call and Zomato buttons.
12. **Footer:** logo, links, address, hours, contact, Google Maps and Zomato (the cafe has no other known social accounts), credits and the student-project note.

![Menu section](docs/screenshots/food.webp)

![The room](docs/screenshots/room.webp)

### Menu page
![Menu cover](docs/screenshots/menu-cover.webp)

- A cover with the logo, the hours and a live status, then a numbered contents list (I–VI) with a photo for each section.
- **All 58 dishes** in six sections. Descriptions are the cafe's own Zomato text, tidied (typos fixed). Dishes with no description on Zomato have none here.
- **Price filters:** All, Under ₹150, ₹150–₹250, ₹250+, a search box, and an **order basket** sent to the cafe on **WhatsApp**, plus an **Order on Zomato** link.
- Restyled with the home page's colours and type (`assets/menu-theme.css`).

![Menu](docs/screenshots/menu.webp)

### Table booking
- Name, mobile, date, time, guests, seating (by the window or the balcony), occasion and notes, with validation in JavaScript (`assets/booking.js`).
- **Time slots follow each day's hours:** from opening time until about 45 minutes before closing, every 30 minutes (Mon 11 am–8:30 pm, Tue 11 am–9 pm, other days 10 am–9 pm). Past slots today are removed.
- The request opens in WhatsApp to the cafe, ready to send.

![Find us](docs/screenshots/find.webp)

### Cursor
- **Ring and dot** (`assets/cursor.js`, `assets/cursor.css`), built to the measurements of the NYX cursor: a 38 px ring with a 1.5 px violet (`#8079ff`) outline that follows the pointer with a short, smooth lag, and a 6 px violet dot exactly on the pointer. Over buttons, links, cards, photos and menu tabs the ring grows to 60 px with a faint violet fill and the dot shrinks to 4 px; clicking squeezes the ring (30 px, or 50 px while hovering). Plain text does not change it. All changes take 0.28 s.
- The normal arrow is hidden; the typing caret returns in text fields. Touch screens keep their normal behaviour, and with "reduce motion" the ring follows without lag.

| Home on a phone | Menu on a phone |
| --- | --- |
| ![Home on mobile](docs/screenshots/home-mobile.webp) | ![Menu on mobile](docs/screenshots/menu-mobile.webp) |

Tested at 1440, 1280 and 375–390 px wide with no sideways scrolling and no console errors.

---

## SEO and accessibility

- Page titles and descriptions, a canonical URL, Open Graph and Twitter cards (balcony photo), `robots.txt` and `sitemap.xml`.
- **schema.org `CafeOrCoffeeShop`** JSON-LD: address, map pin, phone, per-day hours, Google rating, menu link and a Zomato ordering link.
- Semantic sections with headings, a skip link, ARIA tabs for the menu, a labelled mobile menu that closes with Escape, visible focus rings, alt text on every photo, `aria-live` form errors.

## Tech stack

- HTML, CSS and JavaScript, with no build step and no new dependencies.
- GSAP 3, ScrollTrigger and Lenis from a CDN.
- The menu page is a React build (`assets/menu-*.js`, `assets/styles-*.js`); the extra features plug into it from outside.

## Folder structure

```
199f-cafe/
├── index.html            Home page
├── menu.html             Full menu (React build)
├── 404.html              Custom "page not found"
├── robots.txt, sitemap.xml
├── assets/
│   ├── home.css          Home page design system and layout
│   ├── home.js           Loader, hero, scroll motion, menu tabs, signatures rail, nav, status
│   ├── booking.js        Table booking: validation, per-day time slots, WhatsApp request
│   ├── cursor.js/.css    Revolving dial cursor (replaces the mouse arrow)
│   ├── menu-theme.css    Brings the menu page into the new design system
│   ├── menu-hero.js/.css Menu page cover, contents and photo deck
│   ├── menu-order.js     Badges, price filters, order basket, WhatsApp order (also runs on the home page)
│   ├── order.css         The order basket's look on the home page
│   ├── dish-photos.js/.css Small dish photos in the menu rows, on both pages
│   ├── menu-photos.js    Real dish photos on the menu page
│   ├── enhance.js/.css   Menu page reveals, lightbox, progress bar
│   ├── extras.css        Menu page basket and finishing touches
│   ├── styles-*, menu-*  React build for the menu page (menu data lives in menu-*.js)
│   └── legacy/           The previous home page's scripts and styles, no longer loaded
├── brand/                Logo, favicon and the logo's SVG source
├── photos/
│   ├── 199f/             Photos of 199°F Cafe (Google Maps and Zomato)
│   ├── dishes/           More food photos for the showcase, signatures and menu (not from 199°F's own listings)
│   └── solan-*, pahari-* Free-licensed photos of Solan and a Pahari painting
└── docs/screenshots/     Screenshots used in this README
```

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

The site is static. On GitHub Pages: push to a repository, then Settings → Pages → Deploy from branch `main`, folder `/`. `.nojekyll` makes GitHub serve the files as they are.

## Before publishing: things to check

1. **Permission for the photos.** The cafe photos are from Google Maps (guest photos and the cafe's own) and from the cafe's Zomato listing. They are credited on the site, but they are not free-licensed. Ask the cafe, and ideally the guests, before publishing.
2. **WhatsApp.** Booking and ordering send messages to +91 98165 84636. It is not confirmed that this number is on WhatsApp.
3. **Prices and hours** can change. They were copied in December 2026.

## Photo credits

- **199°F Cafe's own photo** on Google Maps: the sign at night.
- **Guest photos on Google Maps:** Darshan R Singh Chouhan (window seats), Sanjeevbuddy (counter), raghvendra singh (mural wall), Wing's and Wheel's (balcony and building), Амалия Полякова (iced coffee on the balcony), Harsh Goyal (drinks), Divesh Verma (dessert).
- **Dish photos:** 199°F Cafe's Zomato listing (cappuccino, pizzas, pasta, chowmein, manchurian, sandwich, fries, thread paneer).
- **Solan hills:** Mayankgupta954, CC BY-SA 4.0. **Solan in fog:** Garconlevis, CC BY-SA 3.0 (Wikimedia Commons).
- **Pahari miniature**, *The Month of Bhadon*, c. 1790: The Cleveland Museum of Art, CC0 (in `photos/`, not shown on the redesigned home page).
- **Logo:** made for this project.

Apart from the logo, every image is a real photograph. There are no AI-generated images.
