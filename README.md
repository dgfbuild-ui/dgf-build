# DGF Build — portfolio site

Plain HTML, CSS and JavaScript. No build step. Hosted on GitHub Pages at https://www.dgfbuild.ca/.

## License and brand assets
This repo is public only so the site can be hosted. It is **not open source**: all rights reserved (see `LICENSE`). The DGF Build name, logos and gorilla mascot are proprietary brand assets and may not be reused without permission.

- Only web- and email-sized images are committed here (`images/`, `images/email/`).
- Full-size master artwork is **not** in this repo. It is kept privately.
- Never commit secrets, client files, contracts or full-size brand masters to this repo. Everything committed here is public, including its history.

## Where to change things

| What | Where |
|---|---|
| Add / edit / remove projects | `js/projects.js` (instructions at the top of the file) |
| Project screenshots | Put images in `images/projects/` and set `image: "images/projects/name.webp"` on that project |
| Phone mockup screens | `index.html`, search for `PHONE SHOWCASE` |
| Email, phone, booking link, Instagram | `index.html`, search for `CONTACT DETAILS` (also the footer). These are TEMPORARY placeholders |
| Contact form delivery | `index.html`, set `data-endpoint` on the form (Formspree, Basin, Netlify Forms…) |
| Domain for SEO / share cards | `index.html` `<head>`: `canonical` and `og:url` |
| Counters | Automatic from `projects.js`; "Apps live on the App Store" uses `data-value` in `index.html` |
| Tech marquee words | `index.html`, search for `TECH MARQUEE` |
| Colours / type | `css/styles.css` (palette at the top) |

## Notes
- The intro plays once per browser session and never for visitors with reduced motion turned on.
- Custom cursor, card tilt and the gorilla head-follow only run on devices with a mouse.
- Easter egg: click the gorilla's headphones.
- Logos are cropped straight from the supplied files (never redrawn). Share image: `images/og-image.png`.


## The project brief form
- Choices (web/app, brand, content, full package, not sure) and timeline are radio cards in `index.html` (`#form`). Service buttons preselect a card via `data-need`.
- To receive submissions, paste a Formspree / Basin / Netlify Forms URL into `data-endpoint` on `<form id="form">`. Empty = shows the thank-you only and sends nothing.
- Validation lives in `js/main.js` (RULES and GROUPS). The hidden `company_site` field is a spam trap; leave it empty.
- Replace the fallback email `inquiry@dgfbuild.ca` in the failure message (in `js/main.js`) once your real address is set.


## Accessibility and motion notes
- A "Skip to content" link is the first tab stop. Every control shows a focus ring (lime, dark green on the lime contact section).
- Reduced-motion users get no intro, no looping animation, no tilt and instant counters. Anyone else can stop the looping background with "Pause background animation" in the footer.
- Contrast was measured: all body text is above 4.5:1, large text above 3:1.
- If you add images, give them `width` and `height` (or put them in a sized frame) so the page doesn't jump while loading.
