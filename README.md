# Trujillo’s Taco Shop Website Redesign

**MIS 481 – Project 2: Local Business Website Redesign**

This is an academic redesign concept. It is not the official website of Trujillo’s Taco Shop and is not affiliated with or endorsed by the business.

- **Original business website:** [trujillosts.com](https://trujillosts.com/) (catering page: [trujillosts.com/catering](https://trujillosts.com/catering/))
- **Live redesign (Netlify):** [trujillosredesign.netlify.app](https://trujillosredesign.netlify.app/)
- **Repository:** [github.com/fbanares0322-star/Local-Business-Website-Redesign](https://github.com/fbanares0322-star/Local-Business-Website-Redesign)

## Project description

Trujillo’s Taco Shop is a Mexican food taco shop on College Avenue near San Diego State University. Acting as a student consulting team, we reviewed the restaurant’s current website, identified its main problems, and built a five-page responsive redesign concept for local customers and SDSU students and student organizations.

## Problems identified and redesign solutions

| Problem with the original site | Why it matters | Redesign solution |
| --- | --- | --- |
| **Limited written content.** The homepage shows a “Nothing Found” message, the About page is one sentence, and the Catering page is only a link to another site. | Visitors can’t quickly learn what the restaurant serves, where it is, or what to do next. | Every page opens with a clear introduction, organized sections, and a call to action. |
| **Menu and deals shown only as images.** The full menu and SDSU specials are three image files. | The 100+ items can’t be searched, resized cleanly on a phone, or read by screen readers, and every price change means editing an image. | All 104 menu items and prices are readable HTML with search and category filters. |
| **Weak visual presentation.** The site uses a dated default WordPress theme, and some files are blocked because they load over an insecure connection. | Students compare restaurants quickly on their phones, and a dated site looks less trustworthy. | One consistent, mobile-first design across all five pages. |
| **Limited food imagery.** One burrito photo is repeated on every page. | Photos help visitors picture the food and decide what to order. | Food photography in the homepage hero, featured items, gallery, and fundraising page. |
| **Few interactive features.** The only tools are a blog search box and a comment form. | Visitors can’t explore the menu, plan an order, or ask about a fundraiser. | Menu search and filters, a demo ordering cart with a price calculator, and a fundraiser request form. |

These are observations about the website, not about the restaurant’s food or service.

## Five-page sitemap

| Page | File | What it does |
| --- | --- | --- |
| Project Overview | `project-overview.html` | Academic brief: the business, problems found, solutions, goals, technologies, AI use, and team contributions. |
| Business Homepage | `index.html` | Introduces the restaurant with featured items and prices, an about section, a photo gallery, SDSU specials, and location details. |
| Menu | `menu.html` | All 104 items and prices from the 2025 SDSU menu board as searchable text in 11 filter categories. |
| Catering | `catering.html` | Demo online ordering: browse items and catering trays, build a cart with tax and total, and check out for pickup or a catering event. |
| Fundraising | `fundraising.html` | A proposed fundraiser program for campus organizations, with requirements and a request form. |

Every page shares the same header navigation and footer, including the academic disclaimer.

## Interactive features

- **Menu search and filters (main technology enhancement):** see below.
- **Order cart and price calculator:** on the Catering page, filter and search 33 items, add them to a cart, change quantities, and see the subtotal, 7.75% sales tax, and total update automatically. Buffet packages enforce a 10-person minimum.
- **Pickup or catering checkout:** choosing a catering event asks for an event date and number of people. The form checks every field and then shows a demo order confirmation.
- **Fundraising request form:** checks every field, only accepts event dates at least 14 days away, and tells the user plainly that the form is not connected and nothing was sent.
- **Responsive navigation:** on small screens the links fold into a menu button, which closes when a link is picked or Escape is pressed.

All forms and the cart run in **demonstration mode**. Nothing is ordered, paid for, sent, or saved, and no real payment or sensitive personal information is collected.

### Main technology enhancement: interactive menu

The original menu existed only as images. On the redesigned Menu page, each menu section is plain HTML, and `js/menu.js` combines a category filter with a live text search. As the visitor types or picks a category, the script shows only the matching items, hides any section with no matches, updates the “Showing X of 104 items” count, and shows a “no matches” message when nothing fits. Searching a section name such as “burrito” also finds every item in that section.

## Technologies

- **HTML5:** page structure, content, menu items, and forms
- **CSS3:** shared design system (`css/style.css`) plus one stylesheet per page, using Grid and Flexbox for responsive layouts
- **Vanilla JavaScript:** shared navigation (`js/main.js`) plus one script per interactive page; no frameworks, backend, or database
- **Git and GitHub:** individual feature branches, commits, and pull requests into `main`
- **Netlify:** static hosting from the `main` branch

## Project structure

```
index.html              Business homepage
menu.html               Searchable menu
catering.html           Demo online ordering and catering checkout
fundraising.html        Fundraiser program and request form
project-overview.html   Academic project overview
css/
  style.css             Shared colors, fonts, header, nav, buttons, footer, layouts
  home.css              Homepage only
  menu.css              Menu page only
  ordering.css          Catering page only
  fundraising.css       Fundraising page only
  overview.css          Project overview only
js/
  main.js               Mobile navigation and footer year (every page)
  menu.js               Menu search and category filters
  ordering.js           Menu data, cart, tax calculator, checkout
  fundraising.js        Fundraising form validation
```

## Content sources

- **Menu items and prices** were typed from Trujillo’s 2025 SDSU menu board and catering menu on its website. Prices may have changed.
- **Address, phone numbers, and “open 7 days a week”** come from Trujillo’s website and menu board.
- **Fundraising terms** (such as “earn up to 20%” and the W-9 requirement) are proposed content and have not been confirmed with the business.
- **Photos** are stock images from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license). They show similar food, not Trujillo’s actual dishes. No AI-generated images are used.

## AI use

AI tools supported planning, design, and development:

- **ChatGPT** helped brainstorm ideas, organize requirements, write prompts, and improve website copy.
- **Claude** (Claude Code and the Claude app) and **GitHub Copilot** helped build, modify, and troubleshoot code, including page layouts, styles, and the interactive scripts.
- **GitHub Copilot and Claude** also helped the team learn Git and GitHub tasks such as branches, commits, and pull requests.

Team members identified the website’s problems, chose the redesign direction, made design and content decisions, reviewed and tested all AI-assisted code, and are responsible for explaining their own work.

## Team contributions

| Team member | Main contribution | GitHub branches |
| --- | --- | --- |
| Isidro | Project overview page | `igomez2877-project-overview`, `igomez2877-overview-css`, `igomez2877-readme` |
| Foster | Business homepage | `homepage_improvements_Foster` |
| Will | Menu page; shared styles; file structure fixes; consistent nav and footer | `will-menu-page`, `will-shared-styles`, `will-fix-file-structure`, `will-consistent-nav-footer` |
| Franz | Catering and online ordering page | `franz-catering-page` |
| Lizzie | Fundraising page | `Fundraising---Lizzie`, `Fundraising-(New)---Lizzie` |

## Run locally

No installation or build step is needed.

1. Clone the repository.
2. Open `index.html` in a modern browser, or run `python3 -m http.server 8000` in the project folder and visit `http://localhost:8000`.

Photos and fonts load from the internet, so an internet connection is needed for the full design.

## Deploy to Netlify

1. In Netlify, choose **Add new site → Import an existing project** and connect this GitHub repository.
2. Select the `main` branch.
3. Leave the build command empty and set the publish directory to `.` (the repository root).
4. Deploy. Every merge into `main` updates the live site.

## Team Git workflow

- Keep `main` stable. Do not commit directly to `main`.
- Before new work, run `git checkout main` and `git pull`, then create a branch named for yourself and the feature, such as `will-menu-page`.
- Make small commits with clear messages, push the branch, and open a pull request into `main` for review before merging.
- Keep merged branches, since contributions are reviewed through them.

## Testing checklist

- [ ] All five pages open, and every header and footer link works.
- [ ] Layout works at desktop, tablet, and phone widths.
- [ ] The mobile menu opens, closes when a link is picked, and closes with Escape.
- [ ] Menu search and category filters work, including the “no matches” message.
- [ ] The Catering cart adds, changes, and removes items, and the tax and total are correct.
- [ ] The Catering checkout shows errors when empty and a demo confirmation when complete.
- [ ] The Fundraising form shows errors when empty and rejects dates less than 14 days away.
- [ ] Photos load, and the browser console shows no errors.
- [ ] The academic disclaimer appears in every footer.
- [ ] No form sends or stores information.
