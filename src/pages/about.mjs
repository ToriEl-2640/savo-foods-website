import { sectionHead, pageHero, featureGrid, img, ctaBand, icon, esc } from "../components.mjs";

export const meta = {
  path: "/about/",
  title: "About Us",
  description:
    "The story, mission, vision, values and growth philosophy behind Savo Foods, an emerging Nigerian food-processing brand."
};

export function render() {
  return `
${pageHero("About Savo Foods", "Making everyday cooking easier, one ingredient at a time.", "Savo Foods is a business being developed around a practical observation: familiar food ingredients can be made more convenient through thoughtful processing and packaging.")}

<section class="section" aria-labelledby="story-title">
  <div class="container split">
    <div class="reveal">
      <p class="eyebrow">Our story</p>
      <h2 id="story-title">Starting with one ingredient</h2>
      <p>Crayfish is a staple of Nigerian kitchens, valued for the depth of flavour it brings to soups, stews and sauces. Preparing it at home can mean sorting through the ingredient and cleaning it before it ever reaches the pot.</p>
      <p>That observation inspired the first Savo Foods concept: a stone-free crayfish powder, developed to make a familiar ingredient more convenient, more carefully processed and more thoughtfully packaged.</p>
      <p>Savo Foods is an early-stage venture. We are focused on getting the first product right, understanding what households and food businesses need, and building a brand that can responsibly grow from there.</p>
    </div>
    <div class="reveal">${img("ingredients", "Illustration of crayfish powder and cooking ingredients on a clean surface", { w: 800, h: 600, cls: "rounded" })}</div>
  </div>
</section>

<section class="section alt" aria-labelledby="mv-title">
  <div class="container">
    <h2 id="mv-title" class="sr-only">Mission and vision</h2>
    <div class="grid cols-2">
      <article class="quote-card reveal">
        <span class="feature-icon">${icon("target")}</span>
        <p class="eyebrow">Our mission</p>
        <p class="statement sm">To make everyday food preparation more convenient through carefully processed, thoughtfully packaged food products.</p>
      </article>
      <article class="quote-card reveal">
        <span class="feature-icon">${icon("grow")}</span>
        <p class="eyebrow">Our vision</p>
        <p class="statement sm">To build a trusted Nigerian food brand known for convenience, quality, and innovation across a growing range of packaged food products.</p>
      </article>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="values-title">
  <div class="container">
    ${sectionHead("What guides us", "Our values")}
    ${featureGrid([
      { icon: "check", title: "Quality-conscious product development", text: "Care at each stage, from ingredient to packaging." },
      { icon: "shield", title: "Hygiene and food safety", text: "Cleanliness and safety are built into how we plan to work." },
      { icon: "pot", title: "Convenience", text: "Products should make real cooking easier." },
      { icon: "users", title: "Customer understanding", text: "We start from what cooks and food businesses actually need." },
      { icon: "handshake", title: "Integrity", text: "We say only what we can stand behind." },
      { icon: "flask", title: "Continuous improvement", text: "We refine our products and processes as we learn." },
      { icon: "leaf", title: "Sustainable business growth", text: "We aim to grow steadily and responsibly." }
    ], "cols-4")}
  </div>
</section>

<section class="section dark" aria-labelledby="growth-title">
  <div class="container">
    <header class="section-head center reveal">
      <p class="eyebrow">Our growth philosophy</p>
      <h2 id="growth-title">Grow carefully. Keep quality close.</h2>
      <p class="lead">Savo Foods intends to grow through six commitments.</p>
    </header>
    <ol class="numbered grid cols-3">
      ${["Understanding customer needs", "Developing useful products", "Improving processing and packaging", "Building distribution relationships", "Expanding product lines responsibly", "Maintaining quality as the business grows"]
        .map((t, i) => `<li class="reveal"><span class="step-num">${String(i + 1).padStart(2, "0")}</span><p>${esc(t)}</p></li>`).join("")}
    </ol>
  </div>
</section>

${ctaBand({ title: "Let's talk about what comes next.", text: "Whether you are a customer, distributor, partner or investor, we would like to hear from you.", label: "Get in touch", path: "/contact/" })}`;
}
