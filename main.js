(() => {
  "use strict";

  /* Mobile navigation */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  };
  if (toggle && nav) {
    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
    });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  }

  /* Header shadow on scroll */
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Reveal on scroll (respects reduced motion via CSS) */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  /* Contact form */
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const params = new URLSearchParams(location.search);
  const pre = params.get("enquiry");
  const select = form.elements.enquiry;
  if (pre && [...select.options].some((o) => o.value === pre)) select.value = pre;

  const rules = {
    name: (v) => (v.trim().length < 2 ? "Please enter your full name." : ""),
    email: (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Please enter a valid email address." : ""),
    enquiry: (v) => (!v ? "Please choose a type of enquiry." : ""),
    message: (v) => (v.trim().length < 10 ? "Please write a message of at least 10 characters." : "")
  };

  const check = (name) => {
    const field = form.elements[name];
    const msg = rules[name](field.value);
    document.getElementById(`${name}-err`).textContent = msg;
    field.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  };
  Object.keys(rules).forEach((n) => {
    form.elements[n].addEventListener("blur", () => check(n));
    form.elements[n].addEventListener("input", () => { if (form.elements[n].getAttribute("aria-invalid") === "true") check(n); });
  });

  const show = (kind, html) => {
    status.className = `form-status ${kind}`;
    status.innerHTML = html;
    status.focus();
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    const results = Object.keys(rules).map(check);
    if (results.includes(false)) {
      const firstBad = Object.keys(rules).find((n) => form.elements[n].getAttribute("aria-invalid") === "true");
      form.elements[firstBad].focus();
      return;
    }
    if (form.elements._gotcha.value) return; // bot

    const endpoint = form.dataset.endpoint;
    const email = form.dataset.email;

    // Honest behaviour: never claim success when nothing was sent.
    if (!endpoint) {
      const mail = email ? ` You can email us directly at <a href="mailto:${email}">${email}</a>.` : "";
      show("error", `<strong>This form is not active yet.</strong> Your message has not been sent.${mail}`);
      return;
    }

    const submit = form.querySelector("button[type=submit]");
    submit.disabled = true;
    submit.textContent = "Sending...";
    try {
      const data = Object.fromEntries(new FormData(form).entries());
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      form.reset();
      show("success", "<strong>Thank you.</strong> Your enquiry has been sent to Savo Foods. We will reply to the email address you provided.");
    } catch (err) {
      const mail = email ? ` Please try again or email <a href="mailto:${email}">${email}</a>.` : " Please try again shortly.";
      show("error", `<strong>Your message could not be sent.</strong>${mail}`);
    } finally {
      submit.disabled = false;
      submit.textContent = "Send enquiry";
    }
  });
})();
