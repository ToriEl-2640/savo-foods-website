import { sectionHead, pageHero, steps, notice, featureGrid, ctaBand } from "../components.mjs";

export const meta = {
  path: "/process/",
  title: "Our Process",
  description:
    "The proposed processing approach for Savo Stone-Free Crayfish Powder, from ingredient selection to packaging, and our commitment to developing food-safety and quality-control procedures."
};

export function render() {
  return `
${pageHero("Our process", "A proposed approach to careful processing", "This page outlines how we intend to process our flagship product. It describes a proposed process under development, not a verified production operation.")}

<section class="section" aria-labelledby="flow-title">
  <div class="container">
    ${sectionHead("Proposed process", "From ingredient to package: eight stages", "The sequence below is the working model for Savo Stone-Free Crayfish Powder. Details will be refined and documented as the product is developed and tested.")}
    ${steps([
      { icon: "seed", title: "Ingredient sourcing and selection", text: "Choosing suitable raw ingredients with care." },
      { icon: "search", title: "Inspection and sorting", text: "Examining and sorting ingredients before further processing." },
      { icon: "sift", title: "Removal of stones and unwanted materials", text: "Taking out stones and other unwanted material." },
      { icon: "sun", title: "Appropriate drying and processing", text: "Drying and handling the ingredient appropriately." },
      { icon: "grind", title: "Grinding and preparation", text: "Grinding to the intended texture and preparing for packing." },
      { icon: "check", title: "Quality checks", text: "Checking the product against defined quality standards." },
      { icon: "pack", title: "Packaging", text: "Sealing the product in suitable, protective packaging." },
      { icon: "truck", title: "Storage and distribution", text: "Storing and moving the product in a way that protects quality." }
    ])}
    <div class="reveal">${notice("Proposed process, not a verified operation", "Savo Foods does not currently claim to operate a factory, automated production line, certified laboratory or industrial processing facility. Production arrangements, equipment and facilities [to be confirmed and described here once established].", "warn")}</div>
  </div>
</section>

<section class="section alt" aria-labelledby="safety-title">
  <div class="container">
    ${sectionHead("Food safety and quality", "Our commitment as production scales", "We are committed to developing appropriate food-safety and quality-control procedures, and to strengthening them as production grows. The areas below describe where we intend to focus.")}
    ${featureGrid([
      { icon: "shield", title: "Hygiene practices", text: "Defining clean handling practices for people, equipment and spaces." },
      { icon: "search", title: "Inspection standards", text: "Setting clear checks for incoming ingredients and finished product." },
      { icon: "flask", title: "Testing and validation", text: "Validating our approach before making product claims." },
      { icon: "pack", title: "Packaging and storage", text: "Selecting packaging and storage methods that protect the product." },
      { icon: "check", title: "Regulatory compliance", text: "Seeking the registrations and approvals that apply to our products, as and when appropriate." },
      { icon: "grow", title: "Continuous improvement", text: "Reviewing and improving procedures as we learn and grow." }
    ], "cols-3")}
  </div>
</section>

${ctaBand({ title: "Questions about our approach?", text: "We are happy to discuss how we are developing our processes with prospective partners.", label: "Start a conversation", path: "/contact/?enquiry=general" })}`;
}
