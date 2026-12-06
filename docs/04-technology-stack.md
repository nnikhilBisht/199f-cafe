# 4. Technology stack and AI use

## Technology

| Part | What is used | Why |
| --- | --- | --- |
| Pages | HTML, CSS and JavaScript | Fast, free to host, no server needed |
| Animation | GSAP 3.12.5 with ScrollTrigger (cdnjs) | Smooth, reliable scroll-linked animation |
| Smooth scrolling | Lenis 1.1.13 (jsDelivr) | Even scrolling for the pinned sections |
| Menu page | A prebuilt React 19 bundle, with small plain scripts for the basket, filters, cover and photos | The menu page is a compiled React build; the extra features attach to it without rebuilding it |
| Fonts | Google Fonts: Montserrat, Instrument Serif | Free and fast to load |
| Map | Google Maps embed | Shows the exact pin and gives directions |
| Messages | WhatsApp links (`wa.me`) | Table requests and orders without a server or payments |
| Delivery | Links to the cafe's Zomato page | The cafe already takes delivery orders there |
| Hosting | GitHub Pages, from the `main` branch | Free, public, HTTPS |
| Code | Git and GitHub | Version history and the public repository |

- **Live site:** https://nnikhilbisht.github.io/199f-cafe/
- **Repository:** https://github.com/nnikhilBisht/199f-cafe

There is no database, login, payment or server-side code. Data entered in the forms stays in the visitor's browser until they choose to send the WhatsApp message.

## How AI was used

The website was built with the help of **Claude Code** (Anthropic's AI coding assistant), directed by the student. The student chose the business, got the owner's permission, set the direction and made the final decisions; the AI wrote most of the code and text from the student's instructions.

| Task | Done by |
| --- | --- |
| Choosing the business, asking the owner's permission | Student |
| Collecting menu, prices, hours and reviews from Google Maps and Zomato | Student and AI |
| Deciding the goals, audience, features and look | Student, with AI suggestions |
| Writing HTML, CSS and JavaScript | AI, following the student's instructions |
| Wireframes and project documents | AI drafts, from the student's instructions |
| Testing on different screen sizes | Automated tests run by the AI in a headless Chrome browser (see [Testing](06-testing-checklist.md)) |
| Checking the content (removing unverified claims, matching prices to the menu) | Student's instruction, carried out with AI |

**What AI was not used for:** no AI-generated images, no invented reviews, prices, hours or owner quotes. Every photo is a real photograph and its source is listed in the footer and README.
