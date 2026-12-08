# Khatu Shyam Enterprises — website

A plain HTML/CSS/JS site. There's no build step: open `index.html` in a browser, or upload the whole folder to any web host (Hostinger, GoDaddy, Netlify, GitHub Pages and so on).

## Pages
| File | Page |
|---|---|
| `index.html` | Home (includes the "Why choose us" section at `#why`) |
| `about.html` | About us |
| `products.html` | Product overview |
| `rugs.html`, `braided.html`, `runners.html`, `poufs.html`, `cushions.html`, `throws.html`, `bedcovers.html`, `placemats.html`, `bath-mats.html` | Category pages |
| `product.html?c=<category>&p=<id>` | Product detail page (generated from the catalogue) |
| `manufacturing.html` | Manufacturing & infrastructure |
| `design-development.html` | Design & development |
| `contact.html` | Contact, enquiry form, map |

## What to update before launch

### 1. Contact details: `assets/js/site.js` (the `SITE` block at the top)
Phone, WhatsApp number, email, address, Google Maps query and social links.
Every page, the footer and the WhatsApp buttons read from this block. Social icons only appear once a URL is filled in.

### 2. Products: `assets/js/products.js`
Every category and product lives in `CATALOGUE`. Edit the text, or copy a product block to add a new one.
**The materials, sizes and constructions are drafts. Confirm them with the client.**
Each product row is `p("id", "Name", "Description", "Material", "Construction")`; its photo is found automatically at `assets/img/products/<category>/<id>.jpg`. The Products page, home carousel and category tabs are all built from this file. Prices are deliberately not shown. Product names were written from the photos where the original file had no product name.

### 3. Photos on the other pages
Any grey or striped box with a "Photo: …" label is a placeholder. Replace it like this:
```html
<!-- before -->
<div class="ph tall" data-label="Photo: fabric production"></div>
<!-- after -->
<div class="ph tall"><img src="assets/img/manufacturing/fabric.jpg" alt="Fabric being woven on our looms"></div>
```
Keep photos under about 300 KB each. Export JPG or WebP at roughly 1600px on the long side.

### 4. Logo
`assets/img/logo-mark.svg` is a vector redraw of the KE mark. If you have the original logo file, replace this SVG with it (keep the same filename).

### 5. Journey years
The journey timeline (Home and About) uses "Growth / Expansion / Today" because only the 1992 founding date was supplied. Swap in real years if you have them.

## Enquiry form
The form needs no server. **Send by email** opens the visitor's mail app with the enquiry filled in. **Send on WhatsApp** opens a WhatsApp chat with the same text.
To have enquiries delivered straight to an inbox instead, sign up for a form service such as Formspree. Then add `action="https://formspree.io/f/XXXX" method="POST"` to the `<form>` in `contact.html` and remove the `data-enquiry` attribute.

## Design notes
- The visual reference is interdecor.net: a quiet, photo-led furnishings site. It uses white and warm sand (`#F2E6DC`) surfaces, charcoal text, a centred uppercase nav, a scrolling announcement strip, a full-width hero, a product carousel, an icon grid and half-text/half-photo feature bands.
- The type is Jost for headings (a free Futura-style face) and Poppins for body text, both from Google Fonts.
- The KE logo's character comes through in small accents. The `--ke-line` gradient (blue K, dark overlap, red E) appears as a slanted mark under headings, the underline on the current page, and edges along the hero and footer. Icons and figures also pick up single strokes of blue or red. Logo navy `#1F3354` is the button colour.
- **The design depends on photography.** Until real photos arrive, the home hero shows a tonal woven pattern. Add an `<img>` inside `.hero-media` in `index.html` and the pattern switches off automatically. Use a wide (about 2400px), bright room shot of a rug.
- The announcement strip text lives in `SITE.announcements` in `assets/js/site.js`. Use it for trade-fair news, e.g. "Meet us at IHGF Delhi, Hall X, Stand Y".
- A UX heuristic review (25 Nov 2026) is published at https://claude.ai/artifact/Vh1zQPiDSuJHiPZbCPjZzb. Its fixes are at the end of `style.css` under "UX heuristic fixes".
- **Placeholder guard:** while the phone or WhatsApp number in `SITE` is still a dummy (`00000…`), call links are hidden and WhatsApp buttons are hidden or point to the enquiry form. Enter real numbers and they all return automatically.
- **Form prefill:** link to `contact.html?purpose=catalogue#enquiry` (also `samples`, `quote`, `custom`, `visit`, `other`) to preselect "What do you need?".
- **Buyer FAQ:** on `contact.html#faq`. Add minimum order, lead times, shipping terms and certifications where the TODO comment says.
- **Motion:** the 12 principles of UI animation are applied where they help. See the "MOTION" block at the end of `style.css`, which is numbered by principle, plus `initReveal` and `initCounters` in `site.js`. Easing comes from the `--ease-*` tokens. Scroll-linked effects (header condense, hero parallax, picture reveals) use CSS scroll-driven animations; browsers without support just show the still page. Every spatial effect is skipped when the visitor's device asks for reduced motion. To count a figure up, give it `data-count` (figures of 1000 or more, i.e. years, are left still).
- `404.html` is the page-not-found page. Most hosts pick it up automatically. A small script in its `<head>` sets a `<base>` at the site root, so it stays styled even for deep missing URLs such as `/repo/old/path/page`.

## Publishing on GitHub Pages
1. Upload everything in this folder **except** `_backup-2026-11-25/` (it is listed in `.gitignore`). `index.html` must sit at the top of the repository, not inside a subfolder.
2. Repository → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<username>.github.io/<repo>/`. Every link and asset path is relative, so it works there, on a `<username>.github.io` repo and on a custom domain.
4. `.nojekyll` tells GitHub to serve the files as-is, without Jekyll processing.
5. GitHub Pages file names are case-sensitive. Keep links lowercase, exactly as the files are named.
- The previous (Archivo/loom) design is saved in `_backup-2026-11-25/`. Delete that folder before uploading the site.
