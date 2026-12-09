import site from "../../config/site.js";
import { pageHero, notice, esc } from "../components.mjs";

export const meta = {
  path: "/privacy/",
  title: "Privacy Policy",
  description: "How Savo Foods handles personal information submitted through this website."
};

export function render() {
  const contact = site.contact.email
    ? `email us at <a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a>`
    : "use the contact form on this website";
  return `
${pageHero("Legal", "Privacy Policy", "How we handle information you share through this website.")}
<section class="section">
  <div class="container narrow prose">
    ${notice("Draft for review", "[This policy is a plain-language starting point. Have it reviewed against applicable Nigerian data-protection requirements before relying on it. Add the date of last update here.]", "warn")}
    <h2>Information we collect</h2>
    <p>When you submit the contact form we receive your name, email address, optional organization, enquiry type and message. We only collect what you choose to send.</p>
    <h2>How we use it</h2>
    <p>We use this information to respond to your enquiry and to manage business conversations with you. We do not sell your personal information.</p>
    <h2>Form processing</h2>
    <p>Form submissions are delivered through a third-party form service chosen by Savo Foods <span class="ph">[service name to be confirmed]</span>, which processes the data on our behalf.</p>
    <h2>Cookies and tracking</h2>
    <p>This website does not set advertising cookies. If analytics tools are added in future, this policy will be updated. Fonts are loaded from Google Fonts, which may receive your IP address.</p>
    <h2>Your choices</h2>
    <p>You may ask us to access, correct or delete the information you have sent. To do so, ${contact}.</p>
  </div>
</section>`;
}
