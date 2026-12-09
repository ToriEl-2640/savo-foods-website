/**
 * PRODUCT CONTENT
 * ------------------------------------------------------------
 * Text wrapped in [square brackets] is rendered as a visible, highlighted
 * "editable placeholder" on the site. Replace it with confirmed information
 * once it exists, and remove the brackets.
 *
 * Do NOT add ingredients, nutrition values, shelf life, weights, prices or
 * regulatory approvals until they are verified.
 */

export const products = [
  {
    slug: "stone-free-crayfish-powder",
    name: "Savo Stone-Free Crayfish Powder",
    category: "Processed food ingredient",
    status: "In development",
    availability:
      "Not yet available for purchase. Register your interest and we will be in touch as the product moves toward launch.",
    short:
      "Developed for convenient everyday cooking, Savo Stone-Free Crayfish Powder is designed to bring the familiar flavour of crayfish into a more convenient, carefully processed, and thoughtfully packaged format.",
    concept: "Premium crayfish powder developed for convenient cooking.",
    benefits: [
      "Convenient to use",
      "Designed to reduce the need for manual sorting",
      "Easy to incorporate into everyday meals",
      "Thoughtfully packaged",
      "Familiar Nigerian food flavour"
    ],
    customers: [
      "Households",
      "Busy parents and caregivers",
      "Home cooks",
      "Restaurants",
      "Caterers",
      "Food vendors",
      "Retail food stores"
    ],
    // General cooking applications. Confirm during product development.
    uses: [
      "Stirring into soups and stews",
      "Seasoning sauces and pepper bases",
      "Adding flavour to rice and bean dishes",
      "Everyday seasoning in home and commercial kitchens"
    ],
    ingredients: "[Final ingredient declaration to be confirmed]",
    packaging: [
      "[Packaging format, e.g. pouch or jar: to be confirmed]",
      "[Packaging material: to be confirmed]"
    ],
    sizes: [
      "[Retail size 1: to be confirmed]",
      "[Retail size 2: to be confirmed]",
      "[Food-business / bulk size: to be confirmed]"
    ],
    storage:
      "[Storage instructions and shelf life to be confirmed once product testing is complete]",
    stoneFreeNote:
      "\u201CStone-free\u201D describes the product's positioning and the sorting and quality-control approach we are developing. It is not an independently certified or guaranteed claim."
  }
];

/** Future concepts. NOT available products. */
export const concepts = [
  {
    key: "conceptClassic",
    name: "Savo Classic Stone-Free Crayfish",
    text: "A traditional crayfish powder concept focused on convenience and everyday cooking.",
    note: ""
  },
  {
    key: "conceptTots",
    name: "Savo Crayfish for Tots",
    text: "A possible specialised product concept intended for family food preparation.",
    note:
      "Concept only. This idea will not be marketed as suitable for babies or toddlers until its ingredients, texture, nutritional profile, allergen information and safety have been properly assessed."
  },
  {
    key: "conceptSpiced",
    name: "Savo Spiced Infusion",
    text: "A potential flavour-oriented crayfish blend concept designed to explore additional cooking applications.",
    note: ""
  }
];
