import { concepts } from "../../config/products.js";
import { href, sectionHead, pageHero, img, badge, btn, icon, esc, rich, productCard, notice, ctaBand, checklist } from "../components.mjs";

export const meta = {
  path: "/products/",
  title: "Products",
  description:
    "Savo Stone-Free Crayfish Powder, our flagship product in development, plus product concepts for the future of Savo Foods."
};

export function render({ products }) {
  const p = products[0];
  return `
${pageHero("Products", "Our product catalogue", "We are starting with one focused product. Everything else on this page is a concept for future development and is not currently available.")}

<section class="section" aria-labelledby="flagship-title">
  <div class="container spotlight">
    <div class="spot-media reveal">${img("pouch", "Concept illustration of the Savo Stone-Free Crayfish Powder pouch", { w: 600, h: 700 })}</div>
    <div class="spot-copy reveal">
      <p class="eyebrow">Flagship product</p>
      <h2 id="flagship-title">${esc(p.name)}</h2>
      <p class="badges">${badge(p.status, "gold")}${badge(p.category)}</p>
      <p class="lead">${esc(p.concept)}</p>
      <p>${esc(p.short)}</p>
      <h3 class="mini-h">Key benefits</h3>
      <ul class="tick-list">${p.benefits.map((b) => `<li>${icon("check")}${esc(b)}</li>`).join("")}</ul>
      <h3 class="mini-h">Potential customer groups</h3>
      <p class="chips">${p.customers.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</p>
      <div class="hero-actions">
        ${btn("View product details", `/products/${p.slug}/`, "primary")}
        ${btn("Product enquiry", "/contact/?enquiry=product", "outline")}
      </div>
    </div>
  </div>
</section>

<section class="section alt" id="future" aria-labelledby="concepts-title">
  <div class="container">
    ${sectionHead("Future products", "Product development concepts", "These concepts show how Savo Foods may develop a broader portfolio. They are ideas under consideration, not confirmed products, and they cannot be purchased.")}
    <div class="grid cols-3">
      ${concepts.map((c) => productCard({ image: c.key, alt: `Concept illustration: ${c.name}`, name: c.name, text: c.text, status: "Product Development Concept", statusVariant: "outline", note: c.note })).join("")}
    </div>
    <div class="reveal">${notice("Concepts are not offers", "Planned products are labelled as concepts until they are developed, tested and launched. No health, nutritional or therapeutic claims are made for any concept.", "flask")}</div>
  </div>
</section>

${ctaBand({ title: "Interested in our products?", text: "Tell us whether you cook at home, run a food business, or distribute and retail food products.", label: "Make an enquiry", path: "/contact/?enquiry=product" })}`;
}

export function renderDetail({ product: p }) {
  const list = (a) => `<ul class="plain-list">${a.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>`;
  const rows = [
    ["Product category", esc(p.category)],
    ["Product concept", esc(p.concept)],
    ["Ingredients", rich(p.ingredients)],
    ["Packaging", list(p.packaging)],
    ["Available sizes", list(p.sizes)],
    ["Storage and shelf life", rich(p.storage)],
    ["Availability", `${badge(p.status, "gold")} ${esc(p.availability)}`]
  ];
  return `
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="${href("/products/")}">Products</a> <span aria-hidden="true">/</span> <span>${esc(p.name)}</span></nav>
    <p class="eyebrow">${esc(p.category)}</p>
    <h1>${esc(p.name)}</h1>
    <p class="lead">${esc(p.short)}</p>
  </div>
</section>

<section class="section" aria-labelledby="detail-title">
  <div class="container detail-grid">
    <div class="gallery reveal">
      ${img("pouch", "Concept illustration of the Savo Stone-Free Crayfish Powder pouch", { w: 600, h: 700, eager: true })}
      <div class="gallery-row">
        ${img("bowl", "Concept illustration of crayfish powder in a bowl", { w: 600, h: 700 })}
        ${img("ingredients", "Illustration of crayfish powder and cooking ingredients", { w: 800, h: 600 })}
      </div>
      <p class="small muted">Illustrations are concept visuals. Product photography will be added once packaged product is available.</p>
    </div>
    <div class="reveal">
      <h2 id="detail-title">Product description</h2>
      <p>${esc(p.short)}</p>
      <h3 class="mini-h">Key benefits</h3>
      <ul class="tick-list">${p.benefits.map((b) => `<li>${icon("check")}${esc(b)}</li>`).join("")}</ul>
      <h3 class="mini-h">Intended uses</h3>
      ${checklist(p.uses)}
      <h3 class="mini-h">Intended customers</h3>
      <p class="chips">${p.customers.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</p>
      ${notice("About the \u201Cstone-free\u201D positioning", p.stoneFreeNote, "shield")}
    </div>
  </div>
</section>

<section class="section alt" aria-labelledby="spec-title">
  <div class="container narrow">
    <h2 id="spec-title" class="reveal">Product information</h2>
    <p class="muted reveal">Highlighted items in [brackets] are editable placeholders for details that have not yet been finalised.</p>
    <dl class="spec reveal">
      ${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
    </dl>
    <div class="hero-actions reveal">
      ${btn("Make a product enquiry", "/contact/?enquiry=product", "primary")}
      ${btn("Wholesale or retail enquiry", "/contact/?enquiry=wholesale", "outline")}
    </div>
  </div>
</section>`;
}
