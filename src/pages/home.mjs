import site from "../../config/site.js";
import { concepts } from "../../config/products.js";
import { btn, sectionHead, featureGrid, img, badge, ctaBand, esc, icon, href } from "../components.mjs";

export const meta = {
  path: "/",
  title: "Home",
  description:
    "Savo Foods is an emerging Nigerian food-processing brand building convenient, carefully processed and thoughtfully packaged food products for households and food businesses."
};

export function render({ products }) {
  const p = products[0];
  return `
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${esc(site.tagline)}</p>
      <h1>Everyday Food, <em>Made Better.</em></h1>
      <p class="lead">Savo Foods is building a modern Nigerian food brand focused on convenient, carefully processed, and thoughtfully packaged food products for households and food businesses.</p>
      <div class="hero-actions">
        ${btn("Explore Our Products", "/products/", "primary")}
        ${btn("Partner With Savo", "/contact/?enquiry=investment", "outline")}
      </div>
      <p class="hero-stage">${icon("flask")}<span>Emerging brand. Flagship product currently in development.</span></p>
    </div>
    <div class="hero-visual reveal">
      ${img("hero", "Concept illustration of the Savo Stone-Free Crayfish Powder pouch beside a bowl of crayfish powder", { w: 800, h: 900, eager: true })}
    </div>
  </div>
</section>

<section class="section intro">
  <div class="container narrow reveal">
    <p class="eyebrow">Who we are</p>
    <p class="statement">At Savo Foods, we believe good food should be easier to prepare and dependable every time. We are developing convenient food products that preserve the familiarity of everyday ingredients while bringing greater care to processing, packaging, and the cooking experience.</p>
    ${btn("Our story", "/about/", "link")}
  </div>
</section>

<section class="section alt" aria-labelledby="problem-title">
  <div class="container">
    ${sectionHead("The everyday challenge", "Familiar ingredients. Real kitchen friction.", "Traditional cooking ingredients are loved for their flavour. Preparing some of them can still take time and effort.")}
    ${featureGrid([
      { icon: "sort", title: "Manual sorting and cleaning", text: "Some ingredients need to be picked through and cleaned by hand before they can be used." },
      { icon: "clock", title: "Preparation time", text: "Preparing traditional ingredients from scratch takes time that many cooks would rather spend elsewhere." },
      { icon: "box", title: "Need for convenient packaged options", text: "Households and food businesses can benefit from products that arrive ready to use in a practical format." },
      { icon: "shield", title: "Confidence in quality and cleanliness", text: "Cooks want to feel sure about how their ingredients were handled, processed and packaged." },
      { icon: "pot", title: "A better cooking experience", text: "Less preparation effort leaves more room to enjoy cooking and serving good food." }
    ], "cols-5")}
    <p class="small muted center-text reveal">These are the practical problems Savo Foods aims to address. They describe our product thinking, not survey findings.</p>
  </div>
</section>

<section class="section" id="spotlight" aria-labelledby="spot-title">
  <div class="container spotlight">
    <div class="spot-media reveal">
      ${img("pouch", "Concept illustration of the Savo Stone-Free Crayfish Powder pouch", { w: 600, h: 700 })}
    </div>
    <div class="spot-copy reveal">
      <p class="eyebrow">Product spotlight</p>
      <h2 id="spot-title">${esc(p.name)}</h2>
      <p class="badges">${badge(p.status, "gold")}${badge(p.category)}</p>
      <p class="lead">${esc(p.short)}</p>
      <h3 class="mini-h">Key benefits we are designing for</h3>
      <ul class="tick-list">${p.benefits.map((b) => `<li>${icon("check")}${esc(b)}</li>`).join("")}</ul>
      <h3 class="mini-h">Intended for</h3>
      <p class="chips">${p.customers.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</p>
      <p class="small muted">Packaging formats: planned, to be confirmed. See the product page for details.</p>
      <div class="hero-actions">
        ${btn("Learn more about the product", `/products/${p.slug}/`, "primary")}
        ${btn("Register interest", "/contact/?enquiry=product", "outline")}
      </div>
    </div>
  </div>
</section>

<section class="section dark" aria-labelledby="why-title">
  <div class="container">
    <header class="section-head center reveal">
      <p class="eyebrow">Why Savo Foods?</p>
      <h2 id="why-title">The principles behind our product development</h2>
      <p class="lead">These are our intended value proposition and the standards we are building toward. They are not certifications or independently verified achievements.</p>
    </header>
    ${featureGrid([
      { icon: "pot", title: "Convenience", text: "Products designed to make everyday cooking simpler." },
      { icon: "seed", title: "Careful ingredient selection", text: "A commitment to choosing ingredients with care." },
      { icon: "shield", title: "Hygienic processing", text: "Processing approaches built around cleanliness and food safety." },
      { icon: "pack", title: "Thoughtful packaging", text: "Packaging designed to protect and present the product well." },
      { icon: "heart", title: "Familiar flavours", text: "Respect for the tastes Nigerian cooks already know." },
      { icon: "users", title: "Customer-focused development", text: "Listening to households and food businesses as products take shape." },
      { icon: "grow", title: "Room to expand", text: "A focused start with potential for a wider product line." }
    ], "cols-4 on-dark")}
  </div>
</section>

<section class="section" aria-labelledby="future-title">
  <div class="container">
    <header class="section-head reveal">
      <p class="eyebrow">Future product vision</p>
      <h2 id="future-title">More Than One Ingredient. A Bigger Food Vision.</h2>
      <p class="lead">Savo Foods intends to explore additional convenient food products based on customer needs, product feasibility and market demand. Everything below is a concept for future development. None of it is currently available.</p>
    </header>
    <div class="grid cols-4 vision-grid">
      ${["Convenient seasoning and ingredient blends", "Other carefully processed traditional food ingredients", "Specialised food products for households", "Convenient food products for restaurants and food businesses"]
        .map((t) => `<div class="vision reveal">${badge("Concept", "outline")}<p>${esc(t)}</p></div>`).join("")}
    </div>
    <p class="reveal">${btn("See product concepts", "/products/#future", "link")}</p>
  </div>
</section>

<section class="section investor" aria-labelledby="inv-title">
  <div class="container investor-grid">
    <div class="reveal">
      <p class="eyebrow">Investors and partners</p>
      <h2 id="inv-title">Help Shape the Future of Convenient Nigerian Foods.</h2>
      <p class="lead">Savo Foods is developing a food-processing brand with an initial focus on convenient, carefully processed food ingredients and a vision for broader packaged-food opportunities. We welcome conversations with investors, distributors, retailers, and strategic partners who share our interest in building a dependable food brand.</p>
      <div class="hero-actions">
        ${btn("Discuss an Investment or Partnership", "/contact/?enquiry=investment", "gold")}
        ${btn("View the business overview", "/business/", "ghost-light")}
      </div>
    </div>
    <ul class="investor-points reveal">
      <li>${icon("target")}<span><strong>A focused first product</strong>One clear concept to validate before expanding.</span></li>
      <li>${icon("chart")}<span><strong>A phased growth plan</strong>Four stages from validation to portfolio expansion.</span></li>
      <li>${icon("handshake")}<span><strong>Open to partnership</strong>Investors, distributors, retailers and food businesses.</span></li>
    </ul>
  </div>
</section>`;
}
