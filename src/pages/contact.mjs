import site from "../../config/site.js";
import { pageHero, esc, icon } from "../components.mjs";

export const meta = {
  path: "/contact/",
  title: "Contact",
  description:
    "Contact Savo Foods about products, investment opportunities, distribution, retail partnerships and wholesale supply."
};

export function render() {
  const c = site.contact;
  const direct = [
    c.email && `<li>${icon("mail")}<a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>`,
    c.phone && `<li>${icon("clock")}<a href="tel:${esc(c.phone.replace(/\s+/g, ""))}">${esc(c.phone)}</a></li>`,
    c.whatsapp && `<li>${icon("mail")}<a href="https://wa.me/${esc(c.whatsapp)}" rel="noopener">WhatsApp</a></li>`,
    c.address && `<li>${icon("home")}<span>${esc(c.address)}</span></li>`,
    c.hours && `<li>${icon("clock")}<span>${esc(c.hours)}</span></li>`
  ].filter(Boolean);

  return `
${pageHero("Contact", "Let's start a conversation", "Tell us who you are and what you are interested in. We welcome enquiries from customers, food businesses, distributors, retailers and investors.")}

<section class="section" aria-labelledby="form-title">
  <div class="container contact-grid">
    <div class="reveal">
      <h2 id="form-title">Send an enquiry</h2>
      <form id="contact-form" class="form" novalidate data-endpoint="${esc(site.formEndpoint)}" data-email="${esc(site.contact.email)}">
        <div class="field">
          <label for="name">Full name <span class="req" aria-hidden="true">*</span></label>
          <input id="name" name="name" type="text" autocomplete="name" required aria-describedby="name-err">
          <p class="err" id="name-err" role="alert"></p>
        </div>
        <div class="field">
          <label for="email">Email address <span class="req" aria-hidden="true">*</span></label>
          <input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-err">
          <p class="err" id="email-err" role="alert"></p>
        </div>
        <div class="field">
          <label for="organization">Organization <span class="opt">(optional)</span></label>
          <input id="organization" name="organization" type="text" autocomplete="organization">
        </div>
        <div class="field">
          <label for="enquiry">Type of enquiry <span class="req" aria-hidden="true">*</span></label>
          <select id="enquiry" name="enquiry" required aria-describedby="enquiry-err">
            <option value="">Select an enquiry type</option>
            ${site.enquiryTypes.map((t) => `<option value="${esc(t.value)}">${esc(t.label)}</option>`).join("")}
          </select>
          <p class="err" id="enquiry-err" role="alert"></p>
        </div>
        <div class="field">
          <label for="message">Message <span class="req" aria-hidden="true">*</span></label>
          <textarea id="message" name="message" rows="6" required minlength="10" aria-describedby="message-err"></textarea>
          <p class="err" id="message-err" role="alert"></p>
        </div>
        <div class="hp" aria-hidden="true"><label>Leave this empty <input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
        <button class="btn btn-primary" type="submit">Send enquiry</button>
        <div id="form-status" class="form-status" role="status" aria-live="polite" tabindex="-1"></div>
      </form>
    </div>
    <aside class="contact-side reveal" aria-label="Other ways to reach us">
      <h2>Who should get in touch?</h2>
      <ul class="plain-list">
        <li><strong>Customers and food businesses:</strong> product enquiries and early interest.</li>
        <li><strong>Distributors and retailers:</strong> distribution, retail and wholesale conversations.</li>
        <li><strong>Investors and partners:</strong> business and investment conversations.</li>
      </ul>
      ${direct.length ? `<h3>Direct contact</h3><ul class="contact-list">${direct.join("")}</ul>` : `<p class="muted">Please use the form and we will respond to the email address you provide.</p>`}
    </aside>
  </div>
</section>`;
}
