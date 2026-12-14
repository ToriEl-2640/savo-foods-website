# Savo Foods Website

Corporate brand website for Savo Foods: an emerging Nigerian food-processing brand, starting with Savo Stone-Free Crayfish Powder.

It is a **static site with zero runtime dependencies**. A small Node script (`scripts/build.mjs`) turns the content config files and page templates into plain HTML, CSS and JS in `dist/`. That output is fast, SEO-friendly and can be hosted anywhere.

**Pages:** Home, About, Products, Product detail, Our Process, Business and Investment, Contact, Privacy Policy, 404.

## Requirements

Node.js 18 or newer. There is nothing to `npm install`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Builds, serves at http://localhost:4173 and rebuilds when files change |
| `npm run preview` | Builds and serves `dist/` once |
| `npm run build` | Builds the production site into `dist/` |
| `node scripts/check-links.mjs` | Checks every internal link, asset and anchor in `dist/` |

## Project structure

```
config/site.js        Tagline, contact details, socials, form endpoint, images, nav
config/products.js    Product details and future product concepts
src/components.mjs    Reusable components: header, footer, logo, cards, steps, CTA band, icons
src/pages/*.mjs       One file per page (copy and wording)
public/styles.css     Design system (colours and fonts are CSS variables at the top)
public/main.js        Mobile nav, scroll reveal, form validation and submission
scripts/art.mjs       Generates the placeholder illustrations and logo mark
```

## Deployment

Run `npm run build`, then publish the `dist/` folder.

- **Netlify / Cloudflare Pages / Vercel:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** `.github/workflows/deploy.yml` builds on every push to `main`, runs the link check and publishes `dist/` to the `gh-pages` branch (Settings > Pages > Deploy from a branch: `gh-pages`). It sets `BASE_PATH` to `/<repo-name>` automatically. For manual deploys, set `basePath: "/repo"` in `config/site.js` or export `BASE_PATH`.
- **Any web host:** upload the contents of `dist/`.

Before launch, set `url` in `config/site.js` (or the `SITE_URL` environment variable) (for example `"https://www.savofoods.com"`). This turns on canonical URLs, social-preview URLs and `sitemap.xml`.

## Updating content

**Tagline:** edit `tagline` in `config/site.js`. Alternative taglines are listed there for convenience.

**Contact details:** fill in `contact` and `social` in `config/site.js`. Anything left as `""` is hidden everywhere (footer, contact page, privacy page). No contact details have been invented.

**Product information:** edit `config/products.js`. Text in `[square brackets]` is shown on the site as a highlighted, dashed-underline **editable placeholder**. Replace it with confirmed information and remove the brackets. Fields still to finalise: ingredients, packaging, sizes, storage and shelf life.

**Adding a product:** add another object to `products` in `config/products.js`. A detail page at `/products/<slug>/` and a footer link are created automatically. The home and products pages currently feature the first product, so edit `src/pages/home.mjs` and `src/pages/products.mjs` if you want to feature more.

**Future product concepts:** edit `concepts` in `config/products.js`. They are always labelled "Product Development Concept".

**Page wording:** edit the matching file in `src/pages/`.

**Colours and fonts:** change the variables at the top of `public/styles.css`. Fonts (Fraunces and Inter) load from Google Fonts. To self-host them, remove the font `<link>` in `src/components.mjs` and add `@font-face` rules.

## Replacing placeholder content

1. **Images.** The illustrations are generated stand-ins marked as concept packaging. To use real photography, put files in `public/images/` (for example `hero.jpg`) and point the key at it in `config/site.js` under `images`. Compress photos before adding them (WebP or JPEG, hero around 1600px wide).
2. **Logo.** The logo is an inline SVG in `logo()` in `src/components.mjs`. Standalone files are generated as `dist/logo-mark.svg` and `dist/logo-mark-mono.svg` (the mono version works for packaging and print).
3. **Financial information.** The Business page has a clearly marked placeholder section. Add verified figures only.
4. **Market research.** The Business page has a placeholder for verified research and sources.
5. **Privacy Policy.** `src/pages/privacy.mjs` is a draft. Have it reviewed against applicable Nigerian data-protection requirements.

## Activating the contact form

The site is static, so a form service must receive submissions.

1. Create a form with a service such as [Formspree](https://formspree.io), Getform or Basin.
2. Paste the endpoint URL into `formEndpoint` in `config/site.js`, then rebuild and redeploy.

The form validates input in the browser and posts JSON to the endpoint. While `formEndpoint` is empty, the form tells the visitor that it is not active and that nothing was sent. It never shows a fake success message. Success is shown only when the service returns an OK response.

## Content principles

The site makes no claims about revenue, market size, certifications, factories, partnerships, testimonials or financial projections. The product is labelled "In development", the process is labelled "proposed", and future products are labelled as concepts. Keep it that way until facts are verified. "Stone-free" is a positioning claim, not a certification.

## Accessibility and performance

Skip link, keyboard-accessible navigation, visible focus states, labelled form fields with `aria-live` status messages, semantic landmarks, and `prefers-reduced-motion` support. Pages are static HTML with one small CSS file and one small JS file. Images are lazy-loaded (the hero image is prioritised) and have explicit dimensions.
