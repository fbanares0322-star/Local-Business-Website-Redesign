# Trujillo’s Taco Shop Website Redesign

**MIS 481 – Project 2**  
This is an academic redesign concept. It is not the official website of Trujillo’s Taco Shop and is not affiliated with or endorsed by the business.

**Existing business website:** [https://trujillosts.com/catering/](https://trujillosts.com/catering/)

## Project description

A five-page, responsive static website concept designed to make restaurant information easier to explore, showcase food, and offer useful demonstration interactions for nearby customers and SDSU student organizations. Business-specific menu details, prices, service availability, contact information, and hours were not verified. Sample details are labeled and should be replaced with approved information before any public business use.

## Problems identified and redesign solutions

| Observed issue in the existing site | Why it matters | Redesign response |
| --- | --- | --- |
| Limited written content | Visitors may not quickly understand the business, its offerings, or their next step. | Add clear page introductions, descriptions, FAQs, and calls to action. |
| Menu and deal details presented primarily as images | Image-based text is hard to search, resize, and use with assistive technology. | Present sample menu cards in HTML and include category filtering and text search. |
| Visual presentation feels dated and is not tailored to students | A weak mobile experience can make discovery harder for student and nearby audiences. | Use a consistent, mobile-first visual system with warm colors, readable type, clear hierarchy, and responsive navigation. |
| Food is not effectively showcased | Visitors get fewer visual cues to help them imagine the food experience. | Feature food photography across the hero, sample menu cards, and gallery. |
| Few useful interactive features | Customers and student organizations lack clear self-service paths. | Add menu controls, FAQs, accessible demo forms, and responsive navigation. |

These are project observations of the linked website, not a claim that the business lacks services that are not shown in the redesign.

## Project goals

- Improve clarity and usability across desktop, tablet, and mobile.
- Make food and information easier to discover.
- Make menu concepts readable as semantic HTML.
- Present catering and fundraising as editable proposals, not verified offers.
- Keep all interactions easy to demonstrate and entirely front-end.

## Sitemap

1. [`project-overview.html`](./project-overview.html) — academic brief, problem/solution mapping, goals, tech, and team placeholders.
2. [`index.html`](./index.html) — redesigned business homepage.
3. [`menu.html`](./menu.html) — searchable sample menu and category filters.
4. [`catering.html`](./catering.html) — proposed catering concepts, FAQ, and demo inquiry form.
5. [`fundraising.html`](./fundraising.html) — proposed campus fundraiser information and application form.

## Technologies

- HTML5 semantic page structure
- CSS3 with responsive Grid/Flexbox layouts and shared design tokens
- Vanilla JavaScript; no backend, framework, or database
- Remote Unsplash-hosted food imagery; replace with approved/local assets as needed

## Interactive features

- Mobile navigation toggle with keyboard Escape support
- Menu category filtering and live text search
- Native FAQ disclosure accordions
- Browser-side catering and fundraising form validation
- Forms do not submit or store data. The fundraising form explicitly reports that a valid request was not sent until a submission service is connected; it does not display a false success confirmation.
- Responsive image cards and accessible focus states

### Main technology enhancement: interactive menu

The menu is rendered as readable HTML cards. Vanilla JavaScript combines category selection with a live search across each card’s text, updates the visible item count, and shows an empty-results state. This improves upon menus embedded only in images and is the primary technology enhancement for the project.

## AI tools and content transparency

AI assistance (Copilot) was used to help draft and refine the site code and copy. Team members should review, verify, and personalize the content. No AI-generated images are used. Food photos load from Unsplash image URLs; the project should verify image suitability and applicable usage/attribution requirements before any external publication.

## Run locally

No package installation or build step is required.

1. Download or clone this project.
2. Open `index.html` directly in a modern browser, or serve the folder with a static local server (for example, `python3 -m http.server 8000`).
3. Visit `http://localhost:8000` when using the local server.

Forms are demonstrations only. Do not enter real contact details. No information is submitted to a server or saved.

## Deploy to Netlify

1. Push the project files to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and connect the repository.
3. Select the stable `main` branch.
4. Leave the build command empty and set the publish directory to the repository root (`.`).
5. Deploy and confirm all five `.html` pages and the `css/` and `js/` asset paths are available.

This is a static site: there is no backend, database, build command, or environment configuration.

## GitHub team workflow

- Keep `main` stable and functional; do not make feature changes directly on `main`.
- Start from the latest `main`, then create a task-specific branch when work is assigned (examples: `add-menu-filter`, `improve-mobile-layout`, `create-catering-form`, `fix-navigation-links`).
- Make small, meaningful commits and push the task branch.
- Open a pull request into `main`; review and test before merging.
- Remove merged branches only when the team no longer needs them.
- Coordinate shared edits to `css/style.css`, page navigation, and shared JavaScript to reduce conflicts.

## Team contributions

Replace these placeholders with team names and completed work:

- **[Team member 1]** — [pages/features completed]
- **[Team member 2]** — [pages/features completed]
- **[Team member 3]** — [pages/features completed]

## Testing checklist

- [ ] Open and navigate all five pages; verify every header/footer link.
- [ ] Check the layout at desktop, tablet, and mobile widths.
- [ ] Open/close the mobile menu by button, follow a link, and press Escape.
- [ ] Search menu terms, change categories, and verify the empty-results message.
- [ ] Submit each form empty and verify inline validation and focus behavior.
- [ ] Submit each form with fictional valid details and verify the demo confirmation.
- [ ] Expand and collapse each FAQ item.
- [ ] Confirm images load with network access; remote Unsplash images require an internet connection.
- [ ] Check browser console for errors.
- [ ] Confirm forms do not send or store information.
- [ ] Confirm the academic disclaimer appears in each footer.
- [ ] Verify menu/services/prices/contact details remain labeled as samples or placeholders.
- [ ] Publish as a static Netlify site with no backend.
