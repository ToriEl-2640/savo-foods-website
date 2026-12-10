import { mkdir, writeFile, cp, rm, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

export async function build() {
  // Re-import with a cache-buster so watch mode picks up content edits.
  const bust = `?t=${Date.now()}`;
  const imp = (p) => import(pathToFileURL(path.join(root, p)).href + bust);

  const { default: site } = await imp("config/site.js");
  const { products } = await imp("config/products.js");
  const { layout } = await imp("src/components.mjs");
  const art = await imp("scripts/art.mjs");
  const pages = await Promise.all(["home", "about", "products", "process", "business", "contact", "privacy"].map((n) => imp(`src/pages/${n}.mjs`)));

  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });

  // Static assets
  if (existsSync(path.join(root, "public"))) await cp(path.join(root, "public"), dist, { recursive: true });

  // Generated illustrations (skipped if a real file with that name exists in /public)
  const generated = {
    "hero.svg": art.heroSvg(),
    "pouch.svg": art.pouchSvg(),
    "bowl.svg": art.bowlSvg(),
    "ingredients.svg": art.ingredientsSvg(),
    "concept-classic.svg": art.conceptSvg("classic"),
    "concept-tots.svg": art.conceptSvg("tots"),
    "concept-spiced.svg": art.conceptSvg("spiced"),
    "og.svg": art.ogSvg()
  };
  await mkdir(path.join(dist, "images"), { recursive: true });
  for (const [name, svg] of Object.entries(generated)) {
    const target = path.join(dist, "images", name);
    if (!existsSync(target)) await writeFile(target, svg);
  }
  await writeFile(path.join(dist, "favicon.svg"), art.appIcon());
  await writeFile(
    path.join(dist, "site.webmanifest"),
    JSON.stringify({
      name: site.name,
      short_name: "Savo",
      start_url: `${site.basePath}/`,
      display: "browser",
      background_color: "#fbf9f3",
      theme_color: "#1d4636",
      icons: [
        { src: `${site.basePath}/icon-192.png?v=2`, sizes: "192x192", type: "image/png" },
        { src: `${site.basePath}/icon-512.png?v=2`, sizes: "512x512", type: "image/png" }
      ]
    }, null, 2)
  );
  await writeFile(path.join(dist, "logo-mark.svg"), art.logoMark());
  await writeFile(path.join(dist, "logo-mark-mono.svg"), art.logoMark({ bg: "#000", leaf: "#fff", accent: "#000" }));

  const out = [];
  const emit = async (urlPath, html) => {
    const file = urlPath === "/404.html" ? path.join(dist, "404.html") : path.join(dist, urlPath, "index.html");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
    out.push(urlPath);
  };

  const ctx = { products };
  for (const page of pages) {
    await emit(page.meta.path, layout({ ...page.meta, body: page.render(ctx), products }));
  }

  // Product detail pages
  const productsPage = pages.find((p) => p.meta.path === "/products/");
  for (const product of products) {
    const detailPath = `/products/${product.slug}/`;
    await emit(
      detailPath,
      layout({
        title: product.name,
        description: product.short,
        path: detailPath,
        body: productsPage.renderDetail({ product }),
        products
      })
    );
  }

  // 404
  await emit(
    "/404.html",
    layout({
      title: "Page not found",
      description: "The page you are looking for could not be found.",
      path: "/404",
      noindex: true,
      products,
      body: `<section class="page-hero"><div class="container"><p class="eyebrow">404</p><h1>Page not found</h1><p class="lead">The page you are looking for does not exist or has moved.</p><p><a class="btn btn-primary" href="${site.basePath}/">Back to home</a></p></div></section>`
    })
  );

  // SEO files
  const base = site.url ? site.url.replace(/\/$/, "") : "";
  await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ""}`);
  if (base) {
    const urls = out.filter((u) => u !== "/404.html").map((u) => `  <url><loc>${base}${u}</loc></url>`).join("\n");
    await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  }

  console.log(`Built ${out.length} pages into dist/`);
  if (!site.formEndpoint) console.warn("! config/site.js: formEndpoint is empty. The contact form will validate but cannot deliver messages yet.");
  if (!site.url) console.warn("! config/site.js: url is empty. Canonical URLs and sitemap.xml are skipped until a domain is set.");
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  build().catch((e) => { console.error(e); process.exit(1); });
}
