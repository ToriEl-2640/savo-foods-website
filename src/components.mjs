import site from "../config/site.js";

/* ---------- helpers ---------- */
export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export const href = (p = "/") => (/^(https?:|mailto:|tel:|#)/.test(p) ? p : site.basePath + p);

/** Render text; segments in [square brackets] become visible editable placeholders. */
export const rich = (text) =>
  esc(text).replace(/\[([^\]]+)\]/g, '<span class="ph" title="Editable placeholder: replace in the config files">[$1]</span>');

export const img = (key, alt, { w, h, cls = "", eager = false } = {}) =>
  `<img src="${href(site.images[key])}?v=2" alt="${esc(alt)}"${w ? ` width="${w}" height="${h}"` : ""}${cls ? ` class="${cls}"` : ""} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

/* ---------- icons (24px, stroke) ---------- */
const P = {
  sort: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  pot: '<path d="M4 10h16v6a4 4 0 01-4 4H8a4 4 0 01-4-4z"/><path d="M2 10h20M9 6c0-2 2-2 2-4M14 6c0-2 2-2 2-4"/>',
  leaf: '<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15z"/><path d="M5 19c3-5 6-8 10-10"/>',
  seed: '<path d="M12 21V11"/><path d="M12 11C12 7 9 5 5 5c0 4 2 6 7 6zM12 14c0-3 3-5 7-5 0 4-2 6-7 6z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  sift: '<path d="M3 8h18l-3 6H6z"/><path d="M9 18v2M12 17v3M15 18v2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  grind: '<path d="M6 4h12l-2 7H8z"/><path d="M8 11l-1 9h10l-1-9M10 15h4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  pack: '<path d="M6 3h12l1 4H5z"/><path d="M5 7l1 14h12l1-14"/><path d="M9 12h6"/>',
  truck: '<path d="M2 6h11v10H2zM13 10h5l3 3v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6"/><path d="M16 5a3.5 3.5 0 010 7M18 14c2 .7 4 2.300 4 6"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',
  chef: '<path d="M7 14a4 4 0 111-7.900 4 4 0 018 0A4 4 0 1117 14v6H7z"/><path d="M7 17h10"/>',
  store: '<path d="M3 9l2-5h14l2 5"/><path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0M5 12v8h14v-8M10 20v-5h4v5"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16l4-5 3 3 5-7"/>',
  handshake: '<path d="M2 12l5-5 4 2 4-2 5 5-3 3-3 3-3-2-3 2-4-4z"/><path d="M9 14l2 2M12 12l2 2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.500 4.500 0 018-2.800A4.500 4.500 0 0120 9c0 6-8 11-8 11z"/>',
  grow: '<path d="M12 21v-9"/><path d="M12 12c0-4-3-7-8-7 0 5 3 7 8 7zM12 15c0-3 2.500-5 7-5 0 4-2.500 6-7 6z"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/><path d="M8 15h8"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>'
};
export const icon = (name, cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name] || ""}</svg>`;

/* ---------- logo ---------- */
// Wordmark: leaves above "Savo", "Foods" beneath, gold swoosh. Colours follow --logo-ink.
let logoId = 0;
export const logo = (cls = "") => {
  const id = `sl${++logoId}`;
  return `
<span class="logo ${cls}">
  <svg class="logo-svg" viewBox="0 0 230 140" width="104" height="63" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#2e8b1f"/><stop offset="1" stop-color="#8fd13a"/></linearGradient><linearGradient id="${id}o" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#f29a14"/></linearGradient></defs><g transform="translate(118 50)"><path d="M0 0C-24 -2 -38 -18 -40 -38C-18 -36 -4 -22 0 0Z" fill="url(#${id}g)"/><path d="M0 0Q-18 -14 -36 -34" stroke="#14532d" stroke-opacity=".45" stroke-width="1.600" fill="none"/><path d="M2 0C-6 -22 2 -44 26 -56C34 -30 24 -10 2 0Z" fill="url(#${id}g)"/><path d="M2 0Q10 -26 24 -50" stroke="#14532d" stroke-opacity=".45" stroke-width="1.600" fill="none"/><path d="M6 -2C18 -22 36 -30 58 -28C48 -10 28 -2 6 -2Z" fill="url(#${id}o)"/></g><text x="112" y="98" text-anchor="middle" font-family="Fraunces, Georgia, 'Times New Roman', serif" font-weight="700" font-size="64" letter-spacing="-1" fill="var(--logo-ink,#14532d)">Savo</text><text x="134" y="127" text-anchor="middle" font-family="Fraunces, Georgia, 'Times New Roman', serif" font-weight="700" font-size="32" fill="var(--logo-ink,#14532d)">Foods</text><path d="M28 138C80 122 152 122 208 131C152 127 86 130 28 138Z" fill="url(#${id}o)"/></svg>
  <span class="sr-only">Savo Foods</span>
</span>`;
};

/* ---------- small building blocks ---------- */
export const btn = (label, path, variant = "primary", extra = "") =>
  `<a class="btn btn-${variant}" href="${href(path)}"${extra}>${esc(label)}${variant === "link" ? "" : icon("arrow", "btn-icon")}</a>`;

export const sectionHead = (eyebrow, title, lead = "", center = false) => `
<header class="section-head${center ? " center" : ""} reveal">
  ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
  <h2>${esc(title)}</h2>
  ${lead ? `<p class="lead">${rich(lead)}</p>` : ""}
</header>`;

export const badge = (text, variant = "") => `<span class="badge ${variant}">${esc(text)}</span>`;

export const notice = (title, text, name = "warn") => `
<aside class="notice" role="note">${icon(name)}<div><strong>${esc(title)}</strong><p>${rich(text)}</p></div></aside>`;

export const ctaBand = ({ title, text, label, path, secondary }) => `
<section class="cta-band" aria-labelledby="cta-title">
  <div class="container cta-inner reveal">
    <div>
      <h2 id="cta-title">${esc(title)}</h2>
      <p>${esc(text)}</p>
    </div>
    <div class="cta-actions">${btn(label, path, "gold")}${secondary ? btn(secondary.label, secondary.path, "ghost-light") : ""}</div>
  </div>
</section>`;

export const productCard = ({ image, alt, name, text, status, statusVariant = "", cta, note }) => `
<article class="card product-card reveal">
  <div class="card-media">${image.startsWith("<") ? image : img(image, alt, { w: 600, h: 520 })}</div>
  <div class="card-body">
    ${badge(status, statusVariant)}
    <h3>${esc(name)}</h3>
    <p>${esc(text)}</p>
    ${note ? `<p class="small muted">${esc(note)}</p>` : ""}
    ${cta ? btn(cta.label, cta.path, "link") : ""}
  </div>
</article>`;

export const featureGrid = (items, cls = "") => `
<div class="grid feature-grid ${cls}">
${items.map((i) => `<article class="feature reveal"><span class="feature-icon">${icon(i.icon)}</span><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></article>`).join("\n")}
</div>`;

export const steps = (items) => `
<ol class="process">
${items.map((s, i) => `<li class="step reveal"><span class="step-num">${String(i + 1).padStart(2, "0")}</span><span class="step-icon">${icon(s.icon)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("\n")}
</ol>`;

export const checklist = (items) => `<ul class="checklist">${items.map((t) => `<li>${icon("check")}<span>${rich(t)}</span></li>`).join("")}</ul>`;

/* ---------- header / footer ---------- */
const header = (current) => `
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header" id="top">
  <div class="container header-inner">
    <a class="brand" href="${href("/")}" aria-label="Savo Foods home">${logo()}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${icon("menu", "i-open")}${icon("close", "i-close")}</button>
    <nav id="site-nav" class="site-nav" aria-label="Primary">
      <ul>
        ${site.nav.map((n) => `<li><a href="${href(n.path)}"${n.path === current ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`).join("")}
      </ul>
      <a class="btn btn-primary btn-sm nav-cta" href="${href("/contact/?enquiry=investment")}">Partner With Savo</a>
    </nav>
  </div>
</header>`;

const socialLabels = { instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn", x: "X (Twitter)", tiktok: "TikTok", youtube: "YouTube" };

const footer = (products) => {
  const c = site.contact;
  const contactItems = [
    c.email && `<li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>`,
    c.phone && `<li><a href="tel:${esc(c.phone.replace(/\s+/g, ""))}">${esc(c.phone)}</a></li>`,
    c.whatsapp && `<li><a href="https://wa.me/${esc(c.whatsapp)}" rel="noopener">WhatsApp</a></li>`,
    c.address && `<li>${esc(c.address)}</li>`,
    c.hours && `<li>${esc(c.hours)}</li>`
  ].filter(Boolean);
  const socials = Object.entries(site.social).filter(([, v]) => v);
  return `
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      ${logo("logo-light")}
      <p>Savo Foods is building a modern Nigerian food brand around convenience, quality-conscious processing and thoughtful packaging.</p>
      ${socials.length ? `<ul class="social" aria-label="Social media">${socials.map(([k, v]) => `<li><a href="${esc(v)}" rel="noopener" target="_blank">${socialLabels[k]}</a></li>`).join("")}</ul>` : ""}
    </div>
    <nav aria-label="Footer navigation"><h2 class="footer-h">Explore</h2>
      <ul>${site.nav.map((n) => `<li><a href="${href(n.path)}">${esc(n.label)}</a></li>`).join("")}</ul></nav>
    <nav aria-label="Products"><h2 class="footer-h">Products</h2>
      <ul>${products.map((p) => `<li><a href="${href(`/products/${p.slug}/`)}">${esc(p.name)}</a></li>`).join("")}
      <li><a href="${href("/products/#future")}">Product concepts</a></li></ul></nav>
    <div><h2 class="footer-h">Contact</h2>
      <ul>${contactItems.join("")}<li><a href="${href("/contact/")}">Send an enquiry</a></li></ul></div>
  </div>
  <div class="container footer-bottom">
    <p>&copy; ${new Date().getFullYear()} Savo Foods. All rights reserved.</p>
    <p><a href="${href("/privacy/")}">Privacy Policy</a></p>
  </div>
</footer>`;
};

/* ---------- document layout ---------- */
export function layout({ title, description, path, body, products, noindex = false }) {
  const full = path === "/" ? `${site.name}: ${site.tagline}` : `${title} | ${site.name}`;
  const url = site.url ? site.url.replace(/\/$/, "") + path : "";
  const og = site.url ? site.url.replace(/\/$/, "") + site.images.ogImage : href(site.images.ogImage);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    description: site.description,
    slogan: site.tagline,
    ...(site.url ? { url: site.url } : {}),
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(Object.values(site.social).filter(Boolean).length ? { sameAs: Object.values(site.social).filter(Boolean) } : {})
  };
  return `<!doctype html>
<html lang="en-NG">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#1d4636">
${noindex ? '<meta name="robots" content="noindex">' : ""}
${url ? `<link rel="canonical" href="${esc(url)}">` : ""}
<link rel="icon" href="${href("/favicon.svg")}?v=2" type="image/svg+xml">
<link rel="icon" href="${href("/favicon-32.png")}?v=2" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="${href("/apple-touch-icon.png")}?v=2" sizes="180x180">
<link rel="manifest" href="${href("/site.webmanifest")}?v=2">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${esc(og)}">
${url ? `<meta property="og:url" content="${esc(url)}">` : ""}
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="${href("/styles.css")}?v=2">
<script>document.documentElement.classList.add("js")</script>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
${header(path)}
<main id="main">
${body}
</main>
${footer(products)}
<script src="${href("/main.js")}" defer></script>
</body>
</html>`;
}

export const pageHero = (eyebrow, title, lead) => `
<section class="page-hero">
  <div class="container">
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h1>${esc(title)}</h1>
    <p class="lead">${rich(lead)}</p>
  </div>
</section>`;
