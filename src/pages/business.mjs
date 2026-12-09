import { sectionHead, pageHero, featureGrid, notice, ctaBand, badge, icon, esc, checklist } from "../components.mjs";

export const meta = {
  path: "/business/",
  title: "Business and Investment",
  description:
    "The Savo Foods business opportunity: market focus, proposed business model, phased growth strategy and how investors, distributors and partners can start a conversation."
};

const phases = [
  { n: 1, title: "Product development and validation", items: ["Refine the initial product", "Establish product specifications", "Validate customer demand", "Develop packaging and branding"] },
  { n: 2, title: "Initial market entry", items: ["Introduce the flagship product", "Build customer feedback channels", "Establish early retail and food-business relationships", "Refine pricing and distribution"] },
  { n: 3, title: "Distribution expansion", items: ["Develop distributor relationships", "Expand geographic reach", "Improve production capacity as demand justifies it"] },
  { n: 4, title: "Product portfolio expansion", items: ["Introduce additional food products", "Strengthen brand recognition", "Build a broader packaged-food business"] }
];

export function render() {
  return `
${pageHero("Business and investment", "A focused product with room to grow", "An overview of the opportunity Savo Foods is pursuing, for investors, grant providers, distributors and strategic partners.")}

<section class="section" aria-labelledby="opp-title">
  <div class="container">
    ${sectionHead("The opportunity", "Convenience in an essential category", "The case for Savo Foods rests on four points of business logic.")}
    ${featureGrid([
      { icon: "pot", title: "Food is an essential category", text: "People cook and eat every day, and food businesses depend on dependable ingredients." },
      { icon: "clock", title: "Convenience creates value", text: "Saving preparation effort can matter to households and to food businesses alike." },
      { icon: "pack", title: "Packaging supports brand and distribution", text: "Packaged products allow consistent branding and a clearer path to retail and wholesale." },
      { icon: "seed", title: "A focused start can lead to a portfolio", text: "One well-executed product can be the foundation for a broader range." }
    ], "cols-4")}
    <div class="reveal">${notice("Market research: to be added", "[Insert verified market research, sizing and sources here when available.] This website intentionally contains no market-size figures or growth rates, because none have been verified.", "chart")}</div>
  </div>
</section>

<section class="section alt" aria-labelledby="market-title">
  <div class="container">
    ${sectionHead("Initial market focus", "Who we intend to serve", "These are intended customer segments. Market validation will be developed through customer research and commercial testing.")}
    <div class="grid cols-4 segments">
      ${[
        ["home", "Urban and suburban households"],
        ["users", "Working professionals"],
        ["heart", "Families"],
        ["chef", "Restaurants"],
        ["pot", "Caterers"],
        ["store", "Food vendors"],
        ["truck", "Retailers and distributors"]
      ].map(([i, t]) => `<div class="segment reveal"><span class="feature-icon">${icon(i)}</span><p>${esc(t)}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="model-title">
  <div class="container split">
    <div class="reveal">
      <p class="eyebrow">Business model</p>
      <h2 id="model-title">Proposed revenue channels</h2>
      <p class="muted">${badge("Proposed", "gold")} These are planned channels. No active sales have been confirmed.</p>
    </div>
    <ul class="channel-list reveal">
      ${["Direct sales", "Retail distribution", "Wholesale supply", "Restaurant and catering supply", "Distributor partnerships", "Future product-line expansion"]
        .map((t) => `<li>${icon("check")}${esc(t)}</li>`).join("")}
    </ul>
  </div>
</section>

<section class="section dark" aria-labelledby="growth-title">
  <div class="container">
    <header class="section-head center reveal">
      <p class="eyebrow">Growth strategy</p>
      <h2 id="growth-title">A phased roadmap</h2>
      <p class="lead">This roadmap is an intended strategy, not a guaranteed outcome. Timing depends on validation, resources and demand.</p>
    </header>
    <ol class="phases">
      ${phases.map((p) => `<li class="phase reveal"><span class="phase-n">Phase ${p.n}</span><h3>${esc(p.title)}</h3><ul>${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></li>`).join("")}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="fin-title">
  <div class="container narrow">
    <header class="section-head reveal">
      <p class="eyebrow">Financial information</p>
      <h2 id="fin-title">Verified financials: to be added</h2>
    </header>
    <div class="reveal">${notice("Placeholder section", "[Add verified financial information here when it is ready, for example funding requirements, use of funds or financial projections prepared by the business.] No funding amounts, valuation, investment terms, projections, revenue or investor commitments are stated on this website.", "warn")}</div>
    <p class="small muted reveal">Nothing on this website constitutes an offer of securities or investment advice. Statements about plans and strategy are forward-looking and may change.</p>
  </div>
</section>

${ctaBand({
  title: "Investment and partnership interest",
  text: "We are open to conversations with investors and partners interested in supporting the development of Savo Foods, from product validation and processing capacity to packaging, distribution, and market expansion.",
  label: "Start a Business Conversation",
  path: "/contact/?enquiry=investment",
  secondary: { label: "Distribution partnership", path: "/contact/?enquiry=distribution" }
})}`;
}
