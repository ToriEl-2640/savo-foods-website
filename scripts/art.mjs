/**
 * Brand illustrations generated as SVG. These are clean STAND-INS for product
 * photography (concept packaging illustrations, not photos of real stock).
 * Replace them with real photography via config/site.js -> images.
 */
const C = {
  green: "#1d4636",
  greenDark: "#12301f",
  cream: "#f6efe0",
  white: "#fbf9f3",
  gold: "#c4a24c",
  brown: "#5b3f2a",
  powder: "#a85d32",
  powderLight: "#c98250"
};

// Deterministic pseudo-random so builds are reproducible.
function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/** Savo Foods wordmark (leaves, "Savo", "Foods", gold swoosh) in a 230x140 box. Matches the site logo. */
let wmId = 0;
export function wordmark(ink = "#14532d", id = "wm") {
  return `<defs><linearGradient id="${id}g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#2e8b1f"/><stop offset="1" stop-color="#8fd13a"/></linearGradient><linearGradient id="${id}o" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#f29a14"/></linearGradient></defs><g transform="translate(118 50)"><path d="M0 0C-24 -2 -38 -18 -40 -38C-18 -36 -4 -22 0 0Z" fill="url(#${id}g)"/><path d="M0 0Q-18 -14 -36 -34" stroke="#14532d" stroke-opacity=".45" stroke-width="1.6" fill="none"/><path d="M2 0C-6 -22 2 -44 26 -56C34 -30 24 -10 2 0Z" fill="url(#${id}g)"/><path d="M2 0Q10 -26 24 -50" stroke="#14532d" stroke-opacity=".45" stroke-width="1.6" fill="none"/><path d="M6 -2C18 -22 36 -30 58 -28C48 -10 28 -2 6 -2Z" fill="url(#${id}o)"/></g><text x="112" y="98" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="64" letter-spacing="-1" fill="${ink}">Savo</text><text x="134" y="127" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="32" fill="${ink}">Foods</text><path d="M28 138C80 122 152 122 208 131C152 127 86 130 28 138Z" fill="url(#${id}o)"/>`;
}

export function pouch({ x = 0, y = 0, s = 1, body = C.green, accent = C.gold, sub = ["Stone-Free", "Crayfish Powder"], tag = "CONCEPT PACK" } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="120" cy="352" rx="118" ry="14" fill="#000" opacity=".16"/>
  <path d="M6 0H234L242 326Q242 342 226 342H14Q-2 342 -2 326Z" fill="${body}"/>
  <path d="M6 0H234L236 40H4Z" fill="#000" opacity=".14"/>
  <g stroke="#000" stroke-opacity=".18" stroke-width="2">${Array.from({ length: 11 }, (_, i) => `<path d="M${14 + i * 21} 4V34"/>`).join("")}</g>
  <path d="M0 56Q120 72 240 56" stroke="${accent}" stroke-width="3" fill="none"/>
  <rect x="26" y="96" width="188" height="170" rx="14" fill="${C.cream}"/>
  <g transform="translate(46 102) scale(.64)">${wordmark(body === C.green ? "#14532d" : body, `wm${++wmId}`)}</g>
  <text x="120" y="226" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="${body}">${sub[0]}</text>
  <text x="120" y="245" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="${body}">${sub[1]}</text>
  <text x="120" y="304" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" letter-spacing="3" fill="${accent}">${tag}</text>
</g>`;
}

export function bowl({ x = 0, y = 0, s = 1 } = {}) {
  const r = rng(7);
  const dots = Array.from({ length: 70 }, () => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    const cx = 130 + Math.cos(a) * d * 96;
    const cy = 56 + Math.sin(a) * d * 22 - (1 - d) * 18;
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(1 + r() * 2).toFixed(1)}" fill="${r() > 0.5 ? C.powderLight : "#8a4a28"}" opacity=".8"/>`;
  }).join("");
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="130" cy="150" rx="130" ry="14" fill="#000" opacity=".15"/>
  <path d="M0 62Q0 150 130 150Q260 150 260 62Z" fill="${C.cream}"/>
  <path d="M0 62Q0 150 130 150Q260 150 260 62" fill="none" stroke="${C.brown}" stroke-opacity=".25" stroke-width="2"/>
  <path d="M30 100Q130 118 230 100" stroke="${C.gold}" stroke-width="2.5" fill="none" opacity=".8"/>
  <ellipse cx="130" cy="62" rx="130" ry="26" fill="#e7dcc3"/>
  <ellipse cx="130" cy="62" rx="112" ry="20" fill="${C.powder}"/>
  <path d="M30 60Q130 -8 230 60Q130 80 30 60Z" fill="${C.powder}"/>
  <path d="M60 52Q130 8 200 52Q130 66 60 52Z" fill="${C.powderLight}" opacity=".55"/>
  ${dots}
</g>`;
}

function sprig({ x, y, rot = 0, s = 1, fill = C.green }) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M0 0Q4 -60 0 -120" stroke="${fill}" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${[20, 50, 80].map((t, i) => `<path d="M0 -${t}Q${i % 2 ? -26 : 26} -${t + 10} ${i % 2 ? -34 : 34} -${t + 34}Q${i % 2 ? -4 : 4} -${t + 22} 0 -${t}Z" fill="${fill}" opacity=".9"/>`).join("")}
</g>`;
}

function seeds(n, seed, w, h, colors) {
  const r = rng(seed);
  return Array.from({ length: n }, () => {
    const cx = (r() * w).toFixed(0);
    const cy = (r() * h).toFixed(0);
    return `<circle cx="${cx}" cy="${cy}" r="${(2 + r() * 3).toFixed(1)}" fill="${colors[Math.floor(r() * colors.length)]}" opacity=".85"/>`;
  }).join("");
}

const svg = (w, h, inner, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}">
<title>${title}</title>${inner}</svg>`;

export function heroSvg() {
  const inner = `
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f9f3e4"/><stop offset="1" stop-color="#eadfc4"/></linearGradient>
  <linearGradient id="surf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c9a4"/><stop offset="1" stop-color="#c9b78c"/></linearGradient>
</defs>
<rect width="800" height="900" fill="url(#bg)"/>
<circle cx="560" cy="330" r="300" fill="${C.green}"/>
<circle cx="560" cy="330" r="300" fill="none" stroke="${C.gold}" stroke-width="2" transform="scale(1.06) translate(-33 -19)" opacity=".7"/>
<rect y="640" width="800" height="260" fill="url(#surf)"/>
<rect y="640" width="800" height="3" fill="#000" opacity=".08"/>
${sprig({ x: 90, y: 690, rot: -14, s: 1.3 })}
${sprig({ x: 700, y: 720, rot: 18, s: 1.1, fill: "#2f6a4f" })}
${seeds(34, 11, 760, 200, ["#8a4a28", "#5b3f2a", C.gold]).replace(/cy="(\d+)"/g, (_, v) => `cy="${+v + 680}"`)}
${pouch({ x: 130, y: 250, s: 1.55 })}
${bowl({ x: 410, y: 560, s: 1.1 })}
<text x="400" y="868" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" letter-spacing="3" fill="${C.brown}" opacity=".7">CONCEPT PACKAGING ILLUSTRATION</text>`;
  return svg(800, 900, inner, "Concept illustration of Savo Stone-Free Crayfish Powder pouch with a bowl of crayfish powder");
}

export function pouchSvg() {
  const inner = `<rect width="600" height="700" fill="#efe6d0"/>
<circle cx="300" cy="330" r="230" fill="#e2d5b4"/>
${pouch({ x: 130, y: 120, s: 1.45 })}`;
  return svg(600, 700, inner, "Concept illustration of the Savo Stone-Free Crayfish Powder pouch");
}

export function bowlSvg() {
  const inner = `<rect width="600" height="700" fill="${C.green}"/>
<circle cx="300" cy="330" r="240" fill="${C.greenDark}"/>
${sprig({ x: 110, y: 560, rot: -10, s: 1.5, fill: "#3d7d5f" })}
${sprig({ x: 500, y: 570, rot: 12, s: 1.3, fill: "#3d7d5f" })}
${bowl({ x: 90, y: 270, s: 1.7 })}
${seeds(20, 5, 520, 80, [C.gold, "#8a4a28"]).replace(/cx="(\d+)"/g, (_, v) => `cx="${+v + 40}"`).replace(/cy="(\d+)"/g, (_, v) => `cy="${+v + 560}"`)}`;
  return svg(600, 700, inner, "Concept illustration of crayfish powder in a ceramic bowl");
}

export function ingredientsSvg() {
  const r = rng(21);
  const items = Array.from({ length: 26 }, () => {
    const cx = 60 + r() * 680, cy = 60 + r() * 480, rot = Math.floor(r() * 180);
    const col = [C.green, "#3d7d5f", C.powder, C.gold, C.brown][Math.floor(r() * 5)];
    return `<ellipse cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" rx="${(10 + r() * 14).toFixed(0)}" ry="${(4 + r() * 6).toFixed(0)}" transform="rotate(${rot} ${cx.toFixed(0)} ${cy.toFixed(0)})" fill="${col}" opacity=".78"/>`;
  }).join("");
  const inner = `<rect width="800" height="600" fill="#f2e9d2"/>${items}
${bowl({ x: 270, y: 230, s: 1 })}
${sprig({ x: 120, y: 540, rot: -12, s: 1.2 })}${sprig({ x: 680, y: 540, rot: 14, s: 1.1, fill: "#2f6a4f" })}`;
  return svg(800, 600, inner, "Illustration of crayfish powder and cooking ingredients on a clean surface");
}

export function conceptSvg(kind) {
  const set = {
    classic: { body: C.green, accent: C.gold, sub: ["Classic Stone-Free", "Crayfish"], bg: "#efe6d0", tag: "PRODUCT CONCEPT" },
    tots: { body: "#3d6a5a", accent: "#d8b866", sub: ["Crayfish", "for Tots"], bg: "#f1ead9", tag: "PRODUCT CONCEPT" },
    spiced: { body: C.brown, accent: C.gold, sub: ["Spiced", "Infusion"], bg: "#ecdfc4", tag: "PRODUCT CONCEPT" }
  }[kind];
  const inner = `<rect width="600" height="520" fill="${set.bg}"/><circle cx="300" cy="250" r="190" fill="#fff" opacity=".35"/>
${pouch({ x: 170, y: 70, s: 1.15, body: set.body, accent: set.accent, sub: set.sub, tag: set.tag })}`;
  return svg(600, 520, inner, `Concept illustration of ${set.sub.join(" ")} packaging (not an available product)`);
}

export function ogSvg() {
  const inner = `<rect width="1200" height="630" fill="${C.green}"/>
<circle cx="980" cy="315" r="260" fill="${C.greenDark}"/>
<g transform="translate(790 70) scale(1.4)">${pouch({ s: 1 })}</g>
<g transform="translate(50 100) scale(1.35)">${wordmark(C.cream, "wmog")}</g>
<text x="84" y="360" font-family="Georgia,serif" font-size="38" fill="${C.gold}">Good Food. Made Easier.</text>
<text x="84" y="415" font-family="Arial,sans-serif" font-size="24" fill="${C.cream}" opacity=".8">A modern Nigerian food-processing brand</text>`;
  return svg(1200, 630, inner, "Savo Foods");
}

export const logoMark = ({ bg = C.green, leaf = C.cream, accent = C.gold } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="24" fill="${bg}"/><path d="M24 34C14 28 14 15 24 9C34 15 34 28 24 34Z" fill="${leaf}"/><path d="M24 14V30" stroke="${bg}" stroke-width="1.6" stroke-linecap="round"/><path d="M13 38Q24 46 35 38" stroke="${accent}" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;

/** App icon / favicon: green rounded square, leaves, white "S", gold swoosh. */
export const appIcon = () => "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" width=\"512\" height=\"512\"><defs><linearGradient id=\"sv-bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4caf2e\"/><stop offset=\".55\" stop-color=\"#1f7a24\"/><stop offset=\"1\" stop-color=\"#0d4a1c\"/></linearGradient><radialGradient id=\"sv-glow\" cx=\".28\" cy=\".22\" r=\".75\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"sv-leaf\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#3a9a20\"/><stop offset=\"1\" stop-color=\"#a8de3e\"/></linearGradient><linearGradient id=\"sv-gold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#ffd84a\"/><stop offset=\"1\" stop-color=\"#f09a1a\"/></linearGradient></defs><rect width=\"512\" height=\"512\" rx=\"112\" fill=\"url(#sv-bg)\"/><rect width=\"512\" height=\"512\" rx=\"112\" fill=\"url(#sv-glow)\"/><g transform=\"translate(10 -40) scale(.88)\"><path d=\"M118 270C80 236 70 188 84 140C138 150 182 190 196 250C170 268 142 276 118 270Z\" fill=\"url(#sv-leaf)\"/><path d=\"M118 270Q138 200 90 146\" stroke=\"#1d6b1c\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M196 262C180 186 214 118 292 82C318 152 292 226 214 270Z\" fill=\"url(#sv-leaf)\"/><path d=\"M200 262Q244 180 286 96\" stroke=\"#1d6b1c\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M272 196C300 150 348 128 404 132C384 180 336 206 272 196Z\" fill=\"url(#sv-gold)\"/></g><g transform=\"translate(0 -16)\"><g transform=\"translate(6 6)\" opacity=\".3\"><path d=\"M394 250C380 222 358 208 328 208C290 208 264 228 264 256C264 288 296 298 330 306C370 315 398 330 398 362C398 392 370 408 330 408C294 408 268 396 256 370\" fill=\"none\" stroke=\"#06300f\" stroke-width=\"40\"/></g><path d=\"M394 250C380 222 358 208 328 208C290 208 264 228 264 256C264 288 296 298 330 306C370 315 398 330 398 362C398 392 370 408 330 408C294 408 268 396 256 370\" fill=\"none\" stroke=\"#fff\" stroke-width=\"40\"/></g><path d=\"M56 440C170 392 310 412 456 368C440 404 400 420 360 426C250 444 150 428 56 440Z\" fill=\"url(#sv-gold)\"/></svg>";
