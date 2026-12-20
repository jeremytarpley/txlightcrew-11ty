# Texas Light Crew website

Shared notes for people and AI agents. Update this file when commands, structure or deployment change.

## Overview
- Static site for Texas Light Crew (Christmas and holiday light installation in Central Texas).
- Main goal: lead generation through quote requests.

## Tech stack
- Eleventy 3 (`@11ty/eleventy`), Node 18 or later
- Nunjucks templates, plain CSS, vanilla JavaScript
- Quote requests link to Jobber client hubs (`src/_includes/quote-modal.njk`)
- Hosting not decided (GitHub Pages or Cloudflare Pages likely; Render was the earlier plan). The build must not depend on any host's features: Eleventy generates everything the site needs, including sitemap, robots.txt and redirects.

## Locations
- Local folder (Jeremy's Mac): `/Users/jeremytarpley/Documents/Github/txlightcrew`
- GitHub: https://github.com/tlcoperations/txlightcrew
- Render URL: https://txlightcrew.onrender.com/ (not connected to this repo yet)
- `package.json` still uses the name `txlightcrew-11ty`. A separate local folder with that name also exists; it is not the one described here.

## Commands
```bash
npm install      # install dependencies
npm start        # dev server at http://localhost:8080
npm run build    # production build to _site/
```
No test or lint scripts are defined.

## Structure
- `src/index.njk`: homepage
- `src/commercial-christmas-lighting.njk`: commercial and HOA page (`/commercial-christmas-lighting/`, same URL as the old site); photos in `src/images/commercial/`
- `src/professional-christmas-light-installation-in-georgetown-round-rock-pflugerville-tx.njk`: Georgetown / Round Rock / Pflugerville area page (live URL kept). Reuses photos from `src/images/commercial/`; page-only photos in `src/images/georgetown/`. Area-page CSS is under "AREA PAGES" at the end of `main.css` (`.area-info`, `.faq`, `.nearby-areas`), reusable for other city pages.
- `src/christmas-light-options.njk`: Christmas light options page (`/christmas-light-options/`, live URL kept). Illustrations are SVG files in `src/images/options/`, rebuilt from the live page's inline SVGs. Page CSS is under "LIGHT OPTIONS PAGE" at the end of `main.css` (`.options-grid`, `.option-card`).
- `src/projects.njk`: Projects gallery (`/projects/`, live URL kept). All 16 photos from the live page's two paginated pages are on one page, converted to 900px WebP in `src/images/projects/`. Page CSS is under "PROJECTS PAGE" at the end of `main.css` (`.projects__intro`, `.showcase--projects` = 4 columns from 900px). The contact section lists the three area phone numbers, as the live page does; no email (the live page shows none).
- `src/services.njk`: Services page (`/services/`, live URL kept). One section per live service (front roofline, full roof outline, lighted wreaths, driveways/paths, wedding/backyard/event), each a photo row with the lightbox, then "Areas We Serve" links and a contact section with both live emails (bcssales residential, austinsales + (512) 240-9890 commercial). Reuses photos from `src/images/projects/`; page-only photos are 900px WebP in `src/images/services/`. Page CSS is under "SERVICES PAGE" at the end of `main.css` (`.service-block`, `.showcase--five`, `.areas-list`). The live hero has no photo; the new one uses the stone-home photo like other pages.
- `src/about-us.njk`: About Us page (`/about-us/`, live URL kept). Photos in `src/images/about/`; the gallery reuses three photos from `src/images/projects/`. Page CSS is under "ABOUT PAGE" at the end of `main.css` (`.about-history`, `.values-grid`, `.team-grid`, `.team-card`). Email is bcssales, as on the live page.
- `src/contact-us.njk`: Contact page (`/contact-us/`, live URL kept). Hero image `src/images/contact/contact-1200.webp` (from the old site's `contact.jpg`). Lists both live emails (bcssales for residential, austinsales for Austin commercial), phone, address and the SMS consent text. Quote buttons open the Jobber pop-up (`data-quote-trigger`); the page has no per-location links of its own. Page CSS is under "CONTACT PAGE" at the end of `main.css`.
- `src/privacy.njk` and `src/terms.njk`: Privacy Policy (`/privacy/`) and SMS/website Terms & Conditions (`/terms/`), live URLs kept, text copied verbatim from the live pages (both "Last updated: September 23, 2026"). No hero; the article uses `.legal` classes ("LEGAL PAGES" at the end of `main.css`). The footer's bottom bar (`.footer-legal` in `footer.njk`) links to both on every page (added 2026-12-19, replacing the earlier decision to leave them off). The contact page's SMS consent text still omits the live "See our SMS Terms and Privacy Policy" sentence; add the links there if wanted.
- Homepage hero video: `src/video/hero.mp4` (1280px wide, no audio, about 1.3 MB, re-encoded from the live site's `Christmas-light-installation-h264.mp4`, which stays in `src/video/` but is not copied to the build). The `<video id="hero-video">` sits under the hero image in `index.njk`; `main.js` ("HERO VIDEO") starts it after page load, skips it for reduced-motion, Save-Data, 3G-or-slower and low-bandwidth (Chromium-only checks) visitors, falls back to the photo if it can't play through within 4 seconds or stalls twice in the first 10 seconds, and shows a pause/play button (WCAG 2.2.2). The hero image stays as the LCP image and fallback.
- `src/_layouts/base.njk`: base layout, includes inlined critical CSS. Social share image tags (`og:image`, `twitter:image`) default to `src/images/social/default-1200x630.jpg`; a page can set front matter `ogImage` (root-relative path), `ogImageAlt`, `ogImageWidth`, `ogImageHeight` to override. Skipped on `noindex` pages.
- `src/_includes/`: header, footer, quote modal
- `src/css/main.css`: full stylesheet
- `src/css/fonts/`: self-hosted Figtree and PT Sans
- `src/js/main.js`: site JavaScript
- `src/images/`: images
- `.eleventy.js`: Eleventy config
- `_site/`: build output. Do not edit.
- `src/_includes/contact-section.njk`: shared "Get in Touch" contact section used on 10 pages (not the homepage or `/contact-us/`, which have their own layouts). Each page sets its own email, phone, labels and wording under `contact:` in its front matter, so locations can differ; the College Station address is added by the partial. Usage notes are in the comment at the top of the partial. Write plain text in front matter (`&`, not `&amp;`).
- `src/_includes/values.njk`: "Benefits & Values" section, shared by the commercial page and the five area pages. Edit the text once there.
- `src/_includes/process-residential.njk`: residential "How It Works" steps for the five area pages. Front matter `bookingNote: true` shows the "Installs start mid-October" note (BCS, Georgetown, Leander); `processTitle` overrides the heading (Georgetown says "home or business"). The homepage and commercial page keep their own process steps.
- `src/_includes/stats.njk`: the shared stats grid (`<dl class="stats-grid">`), used on the homepage, commercial page and all area pages. Each page keeps its own `<section class="stats-bar">` wrapper and optional heading. In body text use `{{ stats.years.number }}`, `{{ stats.jobs.number }}` etc. rather than typing numbers.
- `src/_data/site.json`: site name and production URL (`https://texaslightcrew.com`). Use `{{ site.url }}` for absolute URLs in new templates.

## Sitemap, robots.txt and redirects (generated by Eleventy, host-independent)
- `src/sitemap.njk` builds `/sitemap.xml` from `collections.all` on every build, so added, moved or removed pages update automatically. To leave a page out, add `sitemapExclude: true` to its front matter (pages with `permalink: false` are skipped anyway).
- `<lastmod>` comes from each page's last git commit (`addGlobalData("date", "git Last Modified")` in `.eleventy.js`). The build must have full git history: on GitHub Actions use `actions/checkout` with `fetch-depth: 0`; with a shallow clone every page gets the same date. Check Cloudflare Pages' clone depth if building there.
- `src/404.njk` builds `/404.html` (see "SEO work in progress").
- `src/robots.njk` builds `/robots.txt`, which allows everything and points to the sitemap.
- `src/llms.njk` builds `/llms.txt` (summary and page links for AI tools). It is hand-written, so update it when pages are added, removed or renamed, or when phone numbers or service areas change.
- `src/redirects.njk` + `src/_data/redirects.json`: each `{ "from", "to" }` entry builds an HTML page at the old URL with an instant meta refresh, a canonical link to the new URL and `noindex`. Works on any static host. When you move a page, change its `permalink` and add an entry here. `src/_redirects` adds real 301s for Cloudflare Pages (same entries, copied to `_site/`). When you add a redirect, add it to both files; the build must not rely on `_redirects` alone.
- `src/_headers` is copied to `_site/` for Cloudflare Pages (security headers and cache times: CSS/JS 1 hour, images 1 week, fonts 1 year). Other hosts ignore it.
- `src/.nojekyll` is copied to `_site/` so GitHub Pages serves the build without Jekyll processing; other hosts ignore it.
- These three templates set `eleventyExcludeFromCollections: true`, so they never appear in the sitemap.

## Git workflow
- Jeremy is the only developer: commit directly to `main` (no feature branches or pull requests needed). Pull before starting work.
- Commit author: Jeremy Tarpley <jeremytarpley@tamu.edu>.

## Deployment
- `wrangler.jsonc` deploys `_site` as a Cloudflare Worker with static assets, named `txlightcrew-11ty` (test copy at https://txlightcrew-11ty.jeremytarpley.workers.dev/ from the jeremytarpley/txlightcrew-11ty repo). Run `npm run build` first, then `npx wrangler deploy`. `not_found_handling: "404-page"` serves `/404.html` for missing URLs; `_headers` and `_redirects` in `_site/` work with Workers static assets too.
- As of 2026-12-19, this repo (tlcoperations/txlightcrew) is not connected to any host or the production site. Pushing does not deploy anything.
- Cloudflare Pages settings: build command `npm install && npm run build`, output directory `_site`. `.nvmrc` pins Node 22. After the first deploy, check that `/sitemap.xml` `<lastmod>` dates differ by page; if all are the same the clone is shallow, so build with GitHub Actions (`fetch-depth: 0`) and deploy with Wrangler instead.
- On any host: build command `npm install && npm run build`, publish directory `_site`, full git history (see Sitemap section).
- After launch: submit `https://texaslightcrew.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Conventions
- Keep the live WordPress site's URLs for every page (e.g. `/about-us/`, `/contact-us/`, `/services/`, `/projects/`, `/terms/`, `/free-quote/`, `/professional-christmas-light-installation-in-<area>-tx/`). Set `permalink:` in front matter to match. Redirect only when a change is deliberate.
- `/austin-leander/` has been split to match the live site: header and footer now link to the Georgetown/Round Rock/Pflugerville page and to `/professional-christmas-light-installation-in-leander-tx/` (Leander page not built yet).
- Mobile-first. Desktop navigation styles start at 900px.
- Meet WCAG 2.1 AA: semantic HTML, visible focus states, alt text, accessible nav and modal.
- No external CDN resources.
- Keep CSS and JS from blocking rendering; lazy-load below-fold images.
- Some styles are duplicated in the critical CSS in `base.njk`. Check both places when changing above-the-fold styles.
- The quote modal is sized to open without a scrollbar from 1920x1080 down to 360x640 (two-column options from 700px wide; the intro sentence hides below 700px tall). Re-check those sizes if you add an area to `quote-modal.njk`.
- Hosting filesystems are case-sensitive: match filename case exactly.

## Known gaps (as of 2026-11-29)
- `src/` has the homepage, the commercial page, the five area pages and the Projects, About Us, Contact, Services and Christmas light options pages. `/services/` now has a source file (`src/services.njk`).
- `package-lock.json` is committed (removed from `.gitignore` 2026-12-19) so host builds install the same versions.

- Contact details follow the live site: phone 979-436-4278 (Austin-area pages may use (512) 240-9890; see below) and 12850 Old Wellborn Rd, College Station, TX 77845 on every page; email addresses vary by page, so copy them from the matching live page.
- Exception: the Georgetown/Round Rock/Pflugerville page uses the Austin number (512) 240-9890 in its contact section and JSON-LD, matching the live page (decided 2026-12-19). The footer still shows 979-436-4278.
- The live site's `/projects/page/2/` redirects to `/projects/` (entry in `src/_data/redirects.json`). Add any other old WordPress URLs that won't exist on the new site there too.
- Stats (decided 2026-12-19): numbers and labels are in `src/_data/stats.json` (11 years, 30+ first responders & firefighters, 96% retention, 1,000+ jobs last year). Edit them only there.

## Photo lightbox
- Work-photo galleries open a larger view in a lightbox. Add `data-lightbox="<group>"` to a gallery container; `src/js/main.js` ("PHOTO LIGHTBOX") wraps each `<img>` inside it in a button and builds one shared `<dialog>`. Containers with the same group name on a page are browsed together.
- The viewer shows the image's own file at up to its natural size (max 1200px wide). To show a bigger file than the thumbnail, add `data-full="/images/..."` to the `<img>`.
- Caption: the figure's `<figcaption>` if there is one, otherwise the alt text (hidden from screen readers when it repeats the alt).
- Keyboard: arrows, Home/End, Esc; swipe on touch; clicking outside the photo closes; focus returns to the photo that opened it. CSS is under "PHOTO LIGHTBOX" at the end of `main.css`.
- Used on: homepage Portfolio (`work`) and event photos (`events`), commercial page (`commercial`, both showcase rows), the five area pages' Portfolio (`work`), and `/projects/` (`projects`), `/services/` (one group per service). Not used on the "What We Light" service cards or team photos.

## SEO work in progress (2026-12-19)
- The 2026-12-19 structured data and on-page fixes (`SEO-HANDOFF.md`) are done and the file is deleted; see git history. What is left is under "Still open" below.
- `src/404.njk` builds `/404.html` (GitHub Pages and Cloudflare Pages serve it for missing URLs). Keep its links and assets root-relative. Front matter `noindex: true` (any page) makes `base.njk` output `noindex, follow` and drop the canonical and `og:url` tags; 404 also sets `sitemapExclude` and `eleventyExcludeFromCollections`.

### Content gaps to discuss with Jeremy (don't build until decided)
These came out of the AEO/AI-search review. Each needs a business decision or facts from Jeremy first.
- **Pricing:** "How much does Christmas light installation cost?" is the most-asked question. The site explains supply cost vs. labor cost but gives no numbers. Decide whether to publish a typical range, a "starting at" price, or a list of what drives the price.
- **Permanent lighting:** the homepage mentions permanent holiday lighting in one sentence and there is no page for it. If Texas Light Crew sells it, it needs its own page.
- **Combined FAQ:** key facts are scattered across pages (October 15 discount, when lights come down, customers own their lights, 3-year warranty, 48-hour response, HOA rules, insurance). Decide where a single answer-first FAQ goes (homepage, Services, or its own page) and confirm each answer.
- **Projects captions:** `/projects/` has about 400 words. Add a short caption per photo (city and light type)? Needs the city for each photo.

### Structured data model (2026-12-19)
- The homepage defines the company once: `Organization` with `@id` `https://texaslightcrew.com/#organization` (plus `WebSite` and `Service`). Never add `Review` or `AggregateRating` markup unless Jeremy asks.
- Each of the five area pages defines its own `LocalBusiness` node, `@id` `<page URL>#location`, with `parentOrganization` pointing at `#organization`, that page's own phone, email, `areaServed`, `image` and `hasMap` (Google profile). Its `Service` node's `provider` points at that `#location`. Per-location contact details stay in each page's JSON-LD and front matter, not in a shared data file.
- Pages that aren't about one area (About, Contact, Services, Projects, Options, Commercial) just reference `#organization`. The Contact page also defines a small `Organization` node holding the `contactPoint` list.
- Keep each page's `areaServed` in step with the cities its visible text names. FAQ sections (BCS, Georgetown, Leander, Temple, Waco) must match their `FAQPage` JSON-LD word for word.
- Homepage images are WebP in `src/images/home/` (shared with the area and commercial pages). Keep existing `width`/`height` attributes; the CSS crops to them.

### Still open
- Old live URLs with no page on the new site: `/professional-christmas-light-installation-in-college-station-tx/` redirects to the BCS page and `/free-quote/` to `/contact-us/` (added 2026-12-19, in `redirects.json` and `_redirects`; Jeremy can change the targets). (`/privacy/` and `/terms/`: decided to drop the links, see Structure.)
- Header check: the new "Light Options" item makes the desktop nav seven items. `main.css` tightens its spacing from 900 to 1179px, but nobody has looked at it in a browser at those widths. Check before launch.
- After launch, point each Google Business Profile's website link at its own area page.

### Questions to ask the owner
- **Opening hours:** the old homepage markup said Mon-Sat 8:00-18:00, but nobody has confirmed it. It was removed from the structured data (2026-12-19). If confirmed for each location and the Google profiles, add `openingHoursSpecification` to the `#location` nodes and show the hours on the contact page.
- **Street address per Google profile:** Jeremy says some profiles are service-area only, but not which. Only the Bryan/College Station `#location` node has the College Station street address; the Waco, Temple, Leander and Georgetown nodes have `areaServed` only. The pages still show the College Station address in their contact sections. Confirm each profile and adjust the nodes and visible text to match.

## Secrets
Never put passwords, API keys or tokens in this file or the repo.

## Area pages (built 2026-12-19)
All five live area URLs now have source files in `src/` (`professional-christmas-light-installation-in-<area>-tx.njk`): bryan-college-station, georgetown-round-rock-pflugerville, leander, temple, waco. Each follows its live page's sections and text.
- Shared residential photos are in `src/images/residential/`; Temple photos are in `src/images/temple/`.
- Phone and email follow each live page: BCS 979-436-4278 / bcssales; Waco 979-436-4278 / wacosales; Leander (512) 240-9890 / leandersales; Georgetown (512) 240-9890 / austinsales; Temple (254) 218-5690 / templesales. The College Station address appears on every page.
- The quote modal has a Temple / Belton / Salado option (Jobber hub from the live Temple page). The header dropdown and footer list all five areas; header links set `aria-current` on their own page.
- Google profiles: Temple cid 4987667087936830806; Austin area (Georgetown, Leander) cid 11857068249179463307; Waco and BCS share one profile, cid 8322766863929716250 (confirmed by Jeremy).
- `src/images/residential/novosad-brighter-scaled.jpg` is unused (pages use `novosad-brighter-1200.webp`); Jeremy chose to keep it.
