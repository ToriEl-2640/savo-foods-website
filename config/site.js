/**
 * SAVO FOODS: SITE CONTENT CONFIGURATION
 * ------------------------------------------------------------
 * Edit this file to change the tagline, contact details, social links,
 * form integration and images. Then run `npm run build`.
 *
 * Anything left as "" is simply NOT shown on the website.
 * No contact details, addresses or social accounts have been invented.
 */
export default {
  name: "Savo Foods",

  // Main tagline (used in the header meta, footer and hero eyebrow).
  tagline: "Good Food. Made Easier.",

  // Alternative taglines you may switch to. They are not displayed anywhere.
  alternativeTaglines: [
    "Quality You Can Taste. Care You Can Trust.",
    "Bringing Convenience to Everyday Cooking.",
    "Familiar Ingredients. Better Food Experiences."
  ],

  description:
    "Savo Foods is an emerging Nigerian food-processing brand building convenient, carefully processed and thoughtfully packaged food products, starting with Savo Stone-Free Crayfish Powder.",

  // Public site address, e.g. "https://www.savofoods.com". Used for canonical
  // URLs, social previews and sitemap.xml. Leave "" until a domain exists.
  url: process.env.SITE_URL ?? "",

  // Only needed when hosting in a sub-folder, e.g. "/savo-foods". Otherwise "".
  basePath: process.env.BASE_PATH ?? "",

  // ---------------------------------------------------------------
  // CONTACT DETAILS: fill in only what is real. Empty = hidden.
  // ---------------------------------------------------------------
  contact: {
    email: "",
    phone: "",
    whatsapp: "", // international format digits only, e.g. "234XXXXXXXXXX"
    address: "",
    hours: ""
  },

  // Full URLs. Empty = hidden.
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    x: "",
    tiktok: "",
    youtube: ""
  },

  // ---------------------------------------------------------------
  // CONTACT FORM
  // The site is static, so submissions need a form service. Easiest:
  //   1. Create a free form at https://formspree.io (or Getform, Basin, etc.)
  //   2. Paste its endpoint URL below, e.g. "https://formspree.io/f/abcdwxyz"
  // Until this is set, the form validates input but DOES NOT claim success.
  // It tells the visitor it is not yet active (and offers email if set above).
  // ---------------------------------------------------------------
  formEndpoint: "",

  // ---------------------------------------------------------------
  // IMAGES: the build generates brand illustrations as stand-ins.
  // To use real photography, drop files into /public/images and point the
  // matching key at them, e.g. hero: "/images/hero.jpg".
  // ---------------------------------------------------------------
  images: {
    hero: "/images/hero.svg",
    pouch: "/images/pouch.svg",
    bowl: "/images/bowl.svg",
    ingredients: "/images/ingredients.svg",
    conceptClassic: "/images/concept-classic.svg",
    conceptTots: "/images/concept-tots.svg",
    conceptSpiced: "/images/concept-spiced.svg",
    ogImage: "/images/og.svg"
  },

  nav: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about/" },
    { label: "Products", path: "/products/" },
    { label: "Our Process", path: "/process/" },
    { label: "Business", path: "/business/" },
    { label: "Contact", path: "/contact/" }
  ],

  enquiryTypes: [
    { value: "general", label: "General enquiry" },
    { value: "product", label: "Product enquiry" },
    { value: "investment", label: "Investment opportunity" },
    { value: "distribution", label: "Distribution partnership" },
    { value: "retail", label: "Retail partnership" },
    { value: "wholesale", label: "Wholesale enquiry" },
    { value: "other", label: "Other" }
  ]
};
