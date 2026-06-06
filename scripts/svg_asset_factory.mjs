#!/usr/bin/env node

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

function usage() {
  return [
    "Usage:",
    "  node scripts/svg_asset_factory.mjs --kind logo --name NovaGrid --out ./brand --palette '#101014,#f5f7fb,#42d9ff'",
    "  node scripts/svg_asset_factory.mjs --kind icons --name NovaGrid --icons image,video,model,deploy --out ./icons",
    "  node scripts/svg_asset_factory.mjs --kind pattern --name NovaGrid --out ./brand",
    "",
    "Kinds:",
    "  logo     Writes logo-mark.svg and logo-lockup.svg",
    "  icons    Writes one SVG per requested icon plus sprite.svg",
    "  pattern  Writes brand-pattern.svg",
  ].join("\n");
}

function parseArgs(argv) {
  const args = {
    kind: "logo",
    name: "Brand",
    out: "svg-assets",
    icons: "image,video,model,deploy,shield,wands",
    palette: "#111111,#f7f7f2,#4ad4ff",
  };

  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i];
    const value = argv[i + 1];
    if (key === "--help" || key === "-h") args.help = true;
    else if (key.startsWith("--")) {
      args[key.slice(2)] = value;
      i += 1;
    } else {
      throw new Error(`Unknown argument '${key}'`);
    }
  }
  return args;
}

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function slug(value) {
  return String(value || "asset")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "asset";
}

function hash(input) {
  let value = 2166136261;
  for (const char of String(input)) {
    value ^= char.charCodeAt(0);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function palette(value) {
  const colors = String(value || "")
    .split(",")
    .map((color) => color.trim())
    .filter(Boolean);
  return {
    ink: colors[0] || "#111111",
    paper: colors[1] || "#f7f7f2",
    accent: colors[2] || "#4ad4ff",
    accent2: colors[3] || "#8b5cf6",
  };
}

function svg(width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">\n${body}\n</svg>\n`;
}

function mark(name, colors) {
  const h = hash(name);
  const rotation = (h % 18) - 9;
  const radius = 72 + (h % 18);
  const inner = 26 + (h % 12);
  const sides = 5 + (h % 3);
  const points = [];
  for (let i = 0; i < sides; i += 1) {
    const angle = -Math.PI / 2 + (Math.PI * 2 * i) / sides;
    points.push(`${128 + Math.cos(angle) * radius},${128 + Math.sin(angle) * radius}`);
  }
  return svg(
    256,
    256,
    [
      `  <rect width="256" height="256" rx="56" fill="${esc(colors.ink)}"/>`,
      `  <g transform="rotate(${rotation} 128 128)">`,
      `    <polygon points="${points.join(" ")}" fill="${esc(colors.accent)}" opacity="0.92"/>`,
      `    <circle cx="128" cy="128" r="${inner}" fill="${esc(colors.paper)}"/>`,
      `    <path d="M82 128 H174 M128 82 V174" stroke="${esc(colors.ink)}" stroke-width="13" stroke-linecap="round" opacity="0.78"/>`,
      "  </g>",
    ].join("\n"),
  );
}

function lockup(name, colors) {
  return svg(
    760,
    220,
    [
      `  <rect width="760" height="220" rx="38" fill="${esc(colors.paper)}"/>`,
      "  <g transform=\"translate(32 32) scale(0.61)\">",
      mark(name, colors)
        .replace(/^<svg[^>]*>\n/, "")
        .replace(/\n<\/svg>\n$/, "")
        .split("\n")
        .map((line) => `  ${line}`)
        .join("\n"),
      "  </g>",
      `  <text x="220" y="130" fill="${esc(colors.ink)}" font-family="Inter, Arial, sans-serif" font-size="58" font-weight="760" letter-spacing="0">${esc(name)}</text>`,
      `  <rect x="222" y="150" width="240" height="8" rx="4" fill="${esc(colors.accent)}"/>`,
    ].join("\n"),
  );
}

const iconPaths = {
  image: '<rect x="5" y="6" width="14" height="12" rx="2"/><path d="M7 16l3.5-4 3 3 1.5-2 2 3"/>',
  video: '<rect x="4" y="7" width="11" height="10" rx="2"/><path d="M15 10l5-3v10l-5-3"/>',
  model: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  deploy: '<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M5 18h14v2H5z"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-2.7 8-7 10-4.3-2-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-5"/>',
  wands: '<path d="M4 20L20 4"/><path d="M15 4h5v5"/><path d="M5 5l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z"/>',
  code: '<path d="M9 7l-5 5 5 5"/><path d="M15 7l5 5-5 5"/><path d="M13 5l-2 14"/>',
  storage: '<ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5"/><path d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9S14.5 18.4 12 21c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>',
  workflow: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/><path d="M10 7h4a3 3 0 013 3v4M14 17h-4a3 3 0 01-3-3v-4"/>',
};

function icon(name, colors) {
  const key = slug(name);
  const body = iconPaths[key] || iconPaths.workflow;
  return svg(
    24,
    24,
    `  <g stroke="${esc(colors.ink)}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</g>`,
  );
}

function symbol(name) {
  const key = slug(name);
  const body = iconPaths[key] || iconPaths.workflow;
  return `  <symbol id="${esc(key)}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</g></symbol>`;
}

function pattern(name, colors) {
  const h = hash(name);
  const gap = 36 + (h % 22);
  return svg(
    720,
    420,
    [
      `  <rect width="720" height="420" fill="${esc(colors.paper)}"/>`,
      "  <defs>",
      `    <pattern id="grid" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse">`,
      `      <path d="M ${gap} 0 L 0 0 0 ${gap}" fill="none" stroke="${esc(colors.ink)}" stroke-opacity="0.08" stroke-width="1"/>`,
      "    </pattern>",
      "  </defs>",
      '  <rect width="720" height="420" fill="url(#grid)"/>',
      `  <circle cx="560" cy="130" r="92" fill="${esc(colors.accent)}" opacity="0.22"/>`,
      `  <circle cx="180" cy="288" r="128" fill="${esc(colors.accent2)}" opacity="0.12"/>`,
      `  <path d="M72 320 C210 160 324 392 490 160 C556 70 610 72 664 112" stroke="${esc(colors.ink)}" stroke-width="10" stroke-linecap="round" opacity="0.2"/>`,
    ].join("\n"),
  );
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(usage());
    return;
  }

  const outDir = path.resolve(args.out);
  const colors = palette(args.palette);
  await mkdir(outDir, { recursive: true });

  if (args.kind === "logo") {
    await writeFile(path.join(outDir, "logo-mark.svg"), mark(args.name, colors), "utf8");
    await writeFile(path.join(outDir, "logo-lockup.svg"), lockup(args.name, colors), "utf8");
  } else if (args.kind === "icons") {
    const icons = String(args.icons).split(",").map((item) => item.trim()).filter(Boolean);
    for (const name of icons) {
      await writeFile(path.join(outDir, `${slug(name)}.svg`), icon(name, colors), "utf8");
    }
    await writeFile(path.join(outDir, "sprite.svg"), svg(0, 0, icons.map(symbol).join("\n")), "utf8");
  } else if (args.kind === "pattern") {
    await writeFile(path.join(outDir, "brand-pattern.svg"), pattern(args.name, colors), "utf8");
  } else {
    throw new Error(`Unknown kind '${args.kind}'`);
  }

  console.log(outDir);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

