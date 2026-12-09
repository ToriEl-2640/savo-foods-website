// Verifies every internal link, asset and #anchor in dist/. Run after `npm run build`.
import fs from "node:fs";
import path from "node:path";

const dist = "dist";
const base = process.env.BASE_PATH || "";
let bad = 0;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

for (const f of walk(dist).filter((f) => f.endsWith(".html"))) {
  const html = fs.readFileSync(f, "utf8");
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:)/.test(u)) continue;
    const [pathAndQuery, hash] = u.split("#");
    let p = pathAndQuery.split("?")[0];
    if (base && p.startsWith(base)) p = p.slice(base.length) || "/";
    let target = p ? path.join(dist, p) : f;
    if (p && !path.extname(target)) target = path.join(target, "index.html");
    if (!fs.existsSync(target)) { console.log("BROKEN LINK", f, u); bad++; }
    else if (hash && !fs.readFileSync(target, "utf8").includes(`id="${hash}"`)) { console.log("MISSING ANCHOR", f, u); bad++; }
  }
}
console.log(bad ? `${bad} problem(s) found` : "All internal links OK");
process.exit(bad ? 1 : 0);
