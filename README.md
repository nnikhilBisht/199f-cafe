# 199°F Cafe, Solan: website

A website for **199°F Cafe**, a cafe on the ground floor of the SDC Commercial Complex, Mall Road, Solan (Himachal Pradesh), with big windows over the valley. It was built as the final project for the IIM Bangalore BBA (Digital Business and Entrepreneurship) course *Website Development*.

- **Live site:** https://nnikhilbisht.github.io/199f-cafe/ (GitHub Pages)
- **Repository:** https://github.com/nnikhilBisht/199f-cafe
- **Pages:** Home (`index.html`), Menu (`menu.html`), Not found (`404.html`)
- **Project documents:** [`docs/`](docs/), including the business summary, requirements, design decisions, wireframes and test results

> **A student project.** This is not the official website of 199°F Cafe. The owner gave permission for the website to be built and shown as a student project. The menu, prices, hours, phone number and address come from the cafe's public Zomato and Google Maps listings (December 2026).

![Home page](docs/screenshots/home.webp)

---

## What is real and what is not

| Kind of content | Where it comes from |
| --- | --- |
| **Business details** (address, phone, map pin, hours, rating) | The cafe's Google Maps and Zomato listings, December 2026 |
| **Menu** (58 dishes in 6 categories, names, prices, descriptions) | The cafe's Zomato menu, December 2026. Descriptions are the cafe's own text with typos fixed; six dishes have no description on Zomato and have none here |
| **Reviews** (the 4.8 rating, 214 reviews, eight short quotes) | Public Google reviews, December 2026, with the reviewer's name as shown on Google |
| **Photos of 199°F** (`photos/199f/`) | The cafe's own photo and guest photos on Google Maps, and dish photos from its Zomato listing. Credited in the footer |
| **Outside food photos** (`photos/dishes/`, 15 photos) | Not taken at 199°F. Shown only with a visible label: **"Food inspiration"** (a dish that is not on the 199°F menu) or **"Illustrative photo"** (a dish that is on the menu, in a photo from elsewhere). They carry no price or order button in the photo showcase |
| **Solan photos** | Wikimedia Commons, CC BY-SA, credited in the footer |
| **Design, layout, animations, wording** | Made for this project |
| **Name** | "199°F Cafe" is set in plain type. The cafe's own branding is the orange sign on its building; this site does not use or invent a logo |

There are no AI-generated images.

---

## Cafe details used on the site

| | |
| --- | --- |
| Address | Ground floor, SDC Commercial Complex (Sevi Darpan Complex), near St. Luke's Senior Secondary School, Mall Road, Solan, HP 173212 |
| Map pin | 30.9141578, 77.1053696 |
| Phone | +91 98165 84636 (from Zomato; also used for WhatsApp booking requests and orders) |
| Hours (Google Maps) | Wed–Sun 10 am–9:45 pm · Mon 11 am–9:30 pm · Tue 11 am–10 pm |
| Google rating | 4.8, from 214 reviews (December 2026) |
| Zomato | https://www.zomato.com/solan/199f-cafe-solan-locality/order |
| Menu | 58 dishes in 6 categories, prices from Zomato |

Zomato lists slightly different hours (11 am–9 pm). The site uses the Google Maps hours. The site makes no dietary claim about the cafe as a whole; each dish is described by what is in it.

---

## Pages and sections

### Home page (`index.html`)
1. **Opening animation:** a dial fills while the temperature counts up from 0°F to 199°F, steam rises, and the screen parts into the page (about 5 seconds, once per browser tab, skippable).
2. **Navigation:** Menu, Highlights, The room, Reviews, Find us, a phone link and a "Book a table" button. On phones it opens a full-screen menu.
3. **Hero:** "Brewed at 199°F in Solan.", a live Open now / Closed status from the day's hours, and buttons to book, see the menu and order on Zomato.
4. **Inside 199°F (3D photo showcase):** 31 photos fly out of the depth as you scroll: 16 photos of 199°F (dishes carry their menu price and a **+** button) and 15 photos labelled "Food inspiration".
5. **The cafe (About):** where it is, what is on the menu, two photos of the cafe.
6. **The menu:** all 58 dishes in six tabs, with prices, the cafe's descriptions, small photos for ten dishes, and a **+** on every dish.
7. **Highlights:** 18 cards in a sideways rail. Cards 01–05 use photos of 199°F; cards 06–08 show menu dishes in photos from elsewhere ("Illustrative photo"); cards 09–18 are "Food inspiration" and are not on the menu.
8. **The room:** photos of the windows, counter, mural, balcony and sign, the facilities listed on Google Maps, and a guest quote. A photo of the Solan hills follows.
9. **Reviews:** the Google rating and seven short quotes from public Google reviews.
10. **Find us:** address, the week's hours with today highlighted, phone, directions, a Google Map and a three-step route with photos.
11. **Reservations:** a booking request form (see below), plus call and Zomato options.
12. **Footer:** links, address, hours, contact, Google Maps and Zomato, the student-project note and photo credits.

### Menu page (`menu.html`)
- A cover with the hours and a live status, and a contents list (I–VI) with a photo for each section.
- All 58 dishes in six sections, with **price filters** (All, Under ₹150, ₹150–₹250, ₹250+), a **search box** and a **+** on every dish.
- The same order basket as the home page, sent to the cafe on WhatsApp, plus an "Order on Zomato" link.

### Order basket (both pages)
Every **+** fills one shared order, saved in the browser, so a dish added on the home page is in the basket on the menu page too. The basket opens in a side drawer with quantity buttons and a total, and sends the order to the cafe as a WhatsApp message. `menu.html#order` opens it directly.

### Booking request form
- Name, mobile, date, time, guests, seating, occasion and notes, checked in the browser (`assets/booking.js`): name of at least 2 letters, a 10-digit Indian mobile number, a date from today up to 60 days ahead, and a time slot.
- Time slots follow each day's hours, every 30 minutes, until about 45 minutes before closing. Past slots today are removed.
- **There is no booking server.** The form writes a WhatsApp message to the cafe and says clearly that nothing is booked until the cafe replies.

---

## Design

- **Theme:** dark (black `#000`, surfaces `#0a0a0a` / `#111`), cream text `#f7f6f1`, violet `#8079ff` for focus, buttons and active states, and a violet-to-coral gradient (`#8079ff` → `#ff8a5b`) on the italic accent words. The visual and motion style was modelled on [nyx.today](https://nyx.today/) and applied to the cafe's own photos and content.
- **Type:** Montserrat (headings and text), Instrument Serif italic (accent words), from Google Fonts.
- **Shapes:** pill buttons with a violet glow, 22 px rounded cards, 14 px rounded photos.
- **Motion:** flowing ribbon backgrounds on a canvas, word-by-word heading reveals, the pinned 3D showcase and the pinned Highlights rail (GSAP ScrollTrigger), smooth scrolling (Lenis), a ring-and-dot cursor on devices with a mouse.
- **Reduce motion:** with the system setting on, the opening animation is skipped, the ribbons stand still, the showcase becomes a plain grid and nothing else moves. Without JavaScript every section is still visible.
- Every colour and font is a CSS variable on `:root` in `assets/home.css`; `assets/menu-theme.css` maps the menu page onto the same tokens.

| Home on a phone | Menu on a phone |
| --- | --- |
| ![Home on mobile](docs/screenshots/home-mobile.webp) | ![Menu on mobile](docs/screenshots/menu-mobile.webp) |

![3D photo showcase](docs/screenshots/showcase.webp)

![Menu section](docs/screenshots/food.webp)

![The room](docs/screenshots/room.webp)

![Find us](docs/screenshots/find.webp)

![Menu page cover](docs/screenshots/menu-cover.webp)

![Menu page](docs/screenshots/menu.webp)

---

## SEO and accessibility

- Page titles and descriptions, a canonical URL, Open Graph and Twitter cards (balcony photo), `robots.txt` and `sitemap.xml`.
- schema.org `CafeOrCoffeeShop` data: name, address, map pin, phone, opening hours, menu link and the Zomato ordering link.
- Semantic sections with headings, a skip link, ARIA tabs for the menu, a labelled mobile menu that closes with Escape, visible focus rings, alt text on every image, and form errors announced with `aria-live`.

## Tech stack

- **HTML, CSS and JavaScript**, no build step for the home page.
- **GSAP 3.12.5** with ScrollTrigger and **Lenis 1.1.13**, loaded from public CDNs.
- **Menu page:** a prebuilt **React 19** bundle (`assets/menu-*.js`, `assets/styles-*.js`). The menu data lives in `assets/menu-h8fiiP4E.js`. Extra features (basket, filters, cover, photos) are plain scripts that attach to it from outside.
- **Google Fonts**, **Google Maps** embed, **WhatsApp** links (`wa.me`), **Zomato** links.
- **Hosting:** GitHub Pages from the `main` branch. `.nojekyll` makes GitHub serve the files as they are.

## Folder structure

```
199f-cafe/
├── index.html            Home page
├── menu.html             Full menu (React build plus add-on scripts)
├── 404.html              "Page not found"
├── robots.txt, sitemap.xml
├── assets/
│   ├── home.css / home.js        Home page design system, opening animation, scroll motion, tabs, rail, nav, status
│   ├── booking.js                Booking request form: checks, time slots, WhatsApp message
│   ├── menu-order.js / order.css Order basket, price filters, + buttons (both pages)
│   ├── dish-photos.js/.css       Small dish photos in the menu rows (both pages)
│   ├── cursor.js/.css            Ring-and-dot cursor
│   ├── menu-theme.css            Brings the menu page into the home page design
│   ├── menu-hero.js/.css         Menu page cover and contents
│   ├── menu-photos.js/.css       Section photos on the menu page
│   ├── enhance.js/.css, extras.css  Menu page reveals, lightbox, finishing touches
│   └── menu-*, styles-*          React build for the menu page
├── brand/favicon.svg     Plain-text tab icon ("199°")
├── photos/
│   ├── 199f/             Photos of 199°F Cafe (Google Maps and Zomato)
│   ├── dishes/           Outside food photos, labelled on the site
│   └── solan-*, pahari-* Free-licensed photos (the Pahari painting is not currently shown)
└── docs/                 Project documents, wireframes, test results and screenshots
```

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Before relying on it

1. **WhatsApp:** booking and ordering send messages to +91 98165 84636. It has not been confirmed that this number uses WhatsApp.
2. **Prices, hours and reviews** can change. They were copied in December 2026.
3. **Photos:** the 199°F photos come from public Google Maps and Zomato listings. They are credited, but they are not free-licensed.

## Photo credits

- **199°F Cafe's own photo** on Google Maps: the sign at night.
- **Guest photos on Google Maps:** Darshan R Singh Chouhan (window seats), Sanjeevbuddy (counter), raghvendra singh (mural wall), Wing's and Wheel's (balcony and building), Амалия Полякова (iced coffee on the balcony), Harsh Goyal (drinks), Divesh Verma (dessert).
- **Dish photos:** 199°F Cafe's Zomato listing (cappuccino, pizzas, pasta, chowmein, manchurian, sandwich, fries, thread paneer).
- **Solan hills:** Mayankgupta954, CC BY-SA 4.0. **Solan in fog:** Garconlevis, CC BY-SA 3.0 (Wikimedia Commons).
- **Pahari miniature**, *The Month of Bhadon*, c. 1790: The Cleveland Museum of Art, CC0 (in `photos/`, not shown).
- **Outside food photos** in `photos/dishes/`: not taken at 199°F, labelled "Food inspiration" or "Illustrative photo" on the site.
