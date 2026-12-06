# 6. Testing checklist

Every result below was produced by running the tests, on 2026-12-06. Nothing is marked Pass without a test run.

- **Automated browser tests:** headless Google Chrome, driven through the Chrome DevTools Protocol. Each viewport is emulated (width, height, and for phones a touch screen and mobile user agent). These are emulations, not real phones.
- **Static checks:** a Python script that reads the HTML and the menu data and compares names, prices, counts, ids, links and image files.
- `window.open` is replaced in the browser tests so that WhatsApp is not really opened; the tests read the message the site would send.

## Summary

| Test set | Where | Passed | Failed |
| --- | --- | --- | --- |
| Static checks | Local files | 30 | 0 |
| Browser tests | Local copy (http://127.0.0.1) | 42 | 0 |
| Browser tests | Live site (GitHub Pages) | 42 | 0 |

## Browser tests on the live site

| # | Test case | Device / viewport | Expected | Actual | Pass/Fail | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | home: all images load | Desktop 1440 | 0 broken images | 76 images, 0 broken | Pass |  |
| 2 | home: no sideways scrolling | Desktop 1440 | page width = screen width | 1440px / 1440px | Pass |  |
| 3 | home: console and network | Desktop 1440 | no errors | no errors or failed requests | Pass |  |
| 4 | menu.html: all images load | Desktop 1440 | 0 broken images | 31 images, 0 broken | Pass |  |
| 5 | menu.html: no sideways scrolling | Desktop 1440 | page width = screen width | 1440px / 1440px | Pass |  |
| 6 | menu.html: console and network | Desktop 1440 | no errors | no errors or failed requests | Pass |  |
| 7 | home: all images load | Laptop 1280 | 0 broken images | 76 images, 0 broken | Pass |  |
| 8 | home: no sideways scrolling | Laptop 1280 | page width = screen width | 1280px / 1280px | Pass |  |
| 9 | home: console and network | Laptop 1280 | no errors | no errors or failed requests | Pass |  |
| 10 | menu.html: all images load | Laptop 1280 | 0 broken images | 31 images, 0 broken | Pass |  |
| 11 | menu.html: no sideways scrolling | Laptop 1280 | page width = screen width | 1280px / 1280px | Pass |  |
| 12 | menu.html: console and network | Laptop 1280 | no errors | no errors or failed requests | Pass |  |
| 13 | home: all images load | Tablet 768 | 0 broken images | 76 images, 0 broken | Pass |  |
| 14 | home: no sideways scrolling | Tablet 768 | page width = screen width | 768px / 768px | Pass |  |
| 15 | home: console and network | Tablet 768 | no errors | no errors or failed requests | Pass |  |
| 16 | menu.html: all images load | Tablet 768 | 0 broken images | 31 images, 0 broken | Pass |  |
| 17 | menu.html: no sideways scrolling | Tablet 768 | page width = screen width | 768px / 768px | Pass |  |
| 18 | menu.html: console and network | Tablet 768 | no errors | no errors or failed requests | Pass |  |
| 19 | home: all images load | Mobile 390 | 0 broken images | 76 images, 0 broken | Pass |  |
| 20 | home: no sideways scrolling | Mobile 390 | page width = screen width | 390px / 390px | Pass |  |
| 21 | home: console and network | Mobile 390 | no errors | no errors or failed requests | Pass |  |
| 22 | menu.html: all images load | Mobile 390 | 0 broken images | 31 images, 0 broken | Pass |  |
| 23 | menu.html: no sideways scrolling | Mobile 390 | page width = screen width | 390px / 390px | Pass |  |
| 24 | menu.html: console and network | Mobile 390 | no errors | no errors or failed requests | Pass |  |
| 25 | home: all images load | Small mobile 360 | 0 broken images | 76 images, 0 broken | Pass |  |
| 26 | home: no sideways scrolling | Small mobile 360 | page width = screen width | 360px / 360px | Pass |  |
| 27 | home: console and network | Small mobile 360 | no errors | no errors or failed requests | Pass |  |
| 28 | menu.html: all images load | Small mobile 360 | 0 broken images | 31 images, 0 broken | Pass |  |
| 29 | menu.html: no sideways scrolling | Small mobile 360 | page width = screen width | 360px / 360px | Pass |  |
| 30 | menu.html: console and network | Small mobile 360 | no errors | no errors or failed requests | Pass |  |
| 31 | Mobile menu opens and closes | Mobile 390 | button shown, menu opens with links, Escape closes | {"vis":true,"open":"true","links":8,"after":"false"} | Pass |  |
| 32 | Header links scroll to their sections | Desktop 1440 | each section's top lands near the top of the screen | [["Menu",80],["Highlights",80],["The room",80],["Reviews",80],["Find us",80]] | Pass | pinned sections (showcase, highlights) are long, so a small offset is normal |
| 33 | Home menu tabs switch panels | Desktop 1440 | each tab shows its own panel | [["Coffee & tea11","true",true,11],["Shakes & mojitos15","true",true,15],["Pizza & pasta6","true",true,6],["Chinese9","true",true,9],["Snacks14","true",true,14],["Bakery3","true",true,3]] | Pass |  |
| 34 | Basket: add, change quantity, total, send, empty | Desktop 1440 | 2 × Cappuccino + Veg Pizza = ₹977; minus one = ₹718; WhatsApp message carries the total; removing all shows the empty state | {"afterAdd":["Cappuccino x2","Veg Pizza x1"],"total1":977,"drawerOpen":true,"shownTotal":"₹977","afterMinus":["Cappuccino x1","Veg Pizza x1"],"shownTotal2":"₹718","wa":"https://wa.me/919816584636?text=Hello 199°F Cafe! I'd like to order (Dine-in):\n\n1 × Cappuccino — ₹259\n1 × Veg Pizza — ₹459\n\nTotal: ₹718 (as ","afterShowcase":["Cappuccino x2","Veg Pizza x1"],"emptyList":0,"emptyMsg":true} | Pass |  |
| 35 | Basket is shared with the menu page (menu.html#order) | Desktop 1440 | drawer opens with the same order, ₹420 | {"open":true,"total":"₹420","items":["Latte₹210 each−2+₹420"]} | Pass |  |
| 36 | Menu page: price filter, search and + button | Desktop 1440 | Under ₹150 shows only dishes under ₹150; 'pizza' finds the pizza section; clearing restores 58; + adds Espresso to the order | {"all":58,"count":"58 dishes","under150":18,"countUnder":"18 dishes","maxUnder":140,"searchPizza":6,"pizzaNames":["Plain Pizza","Veg Pizza","Tandoori Paneer Pizza","Red Pasta","White Sauce Pasta, a guest favouriteGuest favourite","Garlic Bread Toast"],"afterClear":58,"added":["Latte ₹210","Espresso ₹119"],"chips":6,"thumbs":10} | Pass |  |
| 37 | Booking form: required fields | Desktop 1440 | empty form shows errors for name, mobile and time (date is pre-filled with today) | ["bk-name: Enter your name.","bk-phone: Enter your mobile number so the cafe can confirm.","bk-time: Pick a time."] | Pass |  |
| 38 | Booking form: mobile number check | Desktop 1440 | '12345' and '5123456789' are rejected | ["Enter a 10-digit Indian mobile number.","Enter a 10-digit Indian mobile number."] | Pass |  |
| 39 | Booking form: date range and time slots | Desktop 1440 | dates from today; slots every 30 min within that day's hours | {"min":"2026-12-06","max":"2027-02-04","slots":["11:00 am","8:30 pm",20]} | Pass |  |
| 40 | Booking form: valid request opens WhatsApp, says nothing is booked yet | Desktop 1440 | WhatsApp link with the details; message says the cafe still has to confirm | {"wa":"https://wa.me/919816584636?text=Hello 199°F Cafe! I'd like to book a table.\n\nName: Test Guest\nMobile: +91 98765 43210\nDate: Monday, 7 December\nTime: 11:00 am\nGu","done":"Almost there, Test. WhatsApp should open with your request ready to send. Nothing is booked yet: send the message and wait for the cafe to reply. If WhatsApp doesn’t work for this number, please call the cafe. NameTest G"} | Pass |  |
| 41 | 404 page renders with links home and to the menu | Desktop 1000 | heading plus two working links | {"h1":"This page went cold.","links":["./","./menu.html"]} | Pass |  |
| 42 | Opening animation counts to 199°F and hands over to the page | Desktop 1440 | dial counting mid-way; removed after about 5 s; page scrolls | {"mid":{"n":"162","loader":true},"end":{"loader":false,"heroReady":true,"scrollLocked":false}} | Pass |  |

The same tests were also run on a local copy before publishing: 42 of 42 passed.

## Static checks (content and code)

| # | Test case | Device / viewport | Expected | Actual | Pass/Fail | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Menu page: total dishes | Any (file check) | Check holds | 58 dishes in 6 categories | Pass | |
| 2 | Menu page: no duplicate dish names | Any (file check) | Check holds | none | Pass | |
| 3 | Menu page: every dish has a price | Any (file check) | Check holds |  | Pass | |
| 4 | Menu page: every dish has a name | Any (file check) | Check holds |  | Pass | |
| 5 | Menu page: dishes without a description (none on Zomato either) | Any (file check) | Check holds | 6: Cold Drink (400 ml glass), Red Pasta, Soup, Focaccia Bread Sandwich, Plain Maggi, Hot Pocket | Pass | |
| 6 | Home menu: dish count | Any (file check) | Check holds | 58 on the home page, 58 on the menu page | Pass | |
| 7 | Home menu: names and prices match the menu page | Any (file check) | Check holds | all 58 match | Pass | |
| 8 | Home menu: no menu-page dish missing | Any (file check) | Check holds | none | Pass | |
| 9 | Home menu: tab counts match their rows | Any (file check) | Check holds | coffee-tea 11, cold-drinks 15, pizza-pasta 6, chinese 9, snacks 14, bakery 3 | Pass | |
| 10 | Home menu: categories match menu page | Any (file check) | Check holds | coffee-tea / cold-drinks / pizza-pasta / chinese / snacks / bakery | Pass | |
| 11 | Showcase: + buttons use menu prices | Any (file check) | Check holds | 10 priced photos; all match | Pass | |
| 12 | Showcase: no price or + on photos of dishes that are not on the menu | Any (file check) | Check holds | 15 photos without a price | Pass | |
| 13 | Highlights: card prices match the menu | Any (file check) | Check holds | all priced cards match | Pass | |
| 14 | Highlights: card count, and only menu dishes have a price | Any (file check) | Check holds | 18 cards, 8 with a price | Pass | |
| 15 | index.html: unique ids | Any (file check) | Check holds | 54 ids, no duplicates | Pass | |
| 16 | index.html: every <img> has an alt attribute | Any (file check) | Check holds | 66 images | Pass | |
| 17 | index.html: in-page and local links resolve | Any (file check) | Check holds | 61 static links checked (menu page header/footer are added by its script) | Pass | |
| 18 | index.html: image files exist | Any (file check) | Check holds | 66 local images | Pass | |
| 19 | menu.html: unique ids | Any (file check) | Check holds | 1 ids, no duplicates | Pass | |
| 20 | menu.html: every <img> has an alt attribute | Any (file check) | Check holds | 0 images | Pass | |
| 21 | menu.html: in-page and local links resolve | Any (file check) | Check holds | 0 static links checked (menu page header/footer are added by its script) | Pass | |
| 22 | menu.html: image files exist | Any (file check) | Check holds | 0 local images | Pass | |
| 23 | 404.html: unique ids | Any (file check) | Check holds | 0 ids, no duplicates | Pass | |
| 24 | 404.html: every <img> has an alt attribute | Any (file check) | Check holds | 0 images | Pass | |
| 25 | 404.html: in-page and local links resolve | Any (file check) | Check holds | 2 static links checked (menu page header/footer are added by its script) | Pass | |
| 26 | 404.html: image files exist | Any (file check) | Check holds | 0 local images | Pass | |
| 27 | Scripts: every photo path they use exists | Any (file check) | Check holds | 28 paths | Pass | |
| 28 | No vegetarian claims, logo files, other-cafe names, photo labels or 'confirmed' booking wording | Any (file check) | Check holds | none found | Pass | |
| 29 | Photos: every file in photos/dishes is still shown | Any (file check) | Check holds | 15/15 shown | Pass | |
| 30 | Photos: 199f photos not referenced (informational) | Any (file check) | Check holds | pizza-sandwich-coffee.webp | Pass | |

## Not tested

- **Real phones and tablets.** All device tests are emulated in desktop Chrome. Safari on iPhone and other browsers (Firefox, Samsung Internet) were not tested.
- **Sending on WhatsApp.** The tests check the message and the `wa.me` link the site builds. They do not send it, and it is not confirmed that the cafe's number uses WhatsApp.
- **Screen readers.** Accessibility was checked in code (labels, alt text, ARIA), not with a screen reader.
- **Slow networks.** Loading was not tested on a throttled connection.
