#!/usr/bin/env node

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

function usage() {
  return [
    "Usage:",
    "  node scripts/optimization_plan.mjs --manifest ./asset-manifest.json --out ./optimization-plan.md",
    "",
    "Creates a command checklist for images, video, GLB/model, texture, SVG, and audio assets.",
  ].join("\n");
}

function parseArgs(argv) {
  const args = { out: "optimization-plan.md" };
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

function q(value) {
  return String(value || "").replaceAll('"', '\\"');
}

function commandsFor(asset) {
  const source = asset.original_file || asset.source_url || asset.optimized_file || `<source-for-${asset.id}>`;
  const target = asset.optimized_file || `<optimized-${asset.id}>`;
  const type = String(asset.type || "").toLowerCase();
  if (["image", "texture", "poster"].includes(type)) {
    return [
      `# Inspect dimensions and file size`,
      `identify "${q(source)}"`,
      `# Convert/resize to web image when ImageMagick is available`,
      `magick "${q(source)}" -resize 2400x2400\\> -strip -quality 82 "${q(target)}"`,
    ];
  }
  if (["video", "loop"].includes(type)) {
    return [
      `# Compress a muted 4-8 second website loop`,
      `ffmpeg -i "${q(source)}" -an -vf "scale=1920:-2,fps=30" -c:v libx264 -crf 24 -movflags +faststart "${q(target)}"`,
      asset.poster ? `ffmpeg -i "${q(target)}" -frames:v 1 "${q(asset.poster)}"` : `# Add a poster path to the manifest, then export a poster frame`,
    ];
  }
  if (["model", "glb", "gltf", "3d"].includes(type)) {
    return [
      `gltf-transform inspect "${q(source)}"`,
      `gltf-transform optimize "${q(source)}" "${q(target)}" --texture-compress webp`,
      `npx gltfjsx "${q(target)}" --transform --types`,
    ];
  }
  if (type === "svg") {
    return [
      `# Keep SVG source readable, then optimize with svgo if available`,
      `npx svgo "${q(source)}" -o "${q(target)}"`,
    ];
  }
  if (type === "audio") {
    return [
      `ffmpeg -i "${q(source)}" -vn -ar 44100 -ac 2 -b:a 128k "${q(target)}"`,
    ];
  }
  return [`# No default optimization command for type '${asset.type}'`];
}

function render(manifest) {
  const lines = [
    `# Optimization Plan: ${manifest.project || "Untitled Project"}`,
    "",
    "Run only the commands that match installed tools and approved asset sources. Keep original source files outside the production `public/` folder.",
    "",
  ];

  for (const asset of manifest.assets || []) {
    lines.push(`## ${asset.id}`);
    lines.push("");
    lines.push(`- Type: ${asset.type || ""}`);
    lines.push(`- Role: ${asset.role || ""}`);
    lines.push(`- Source: ${asset.source || ""}`);
    lines.push(`- License: ${asset.license || ""}`);
    lines.push(`- Target: \`${asset.optimized_file || ""}\``);
    if (asset.fallback) lines.push(`- Fallback: \`${asset.fallback}\``);
    lines.push("");
    lines.push("```bash");
    lines.push(...commandsFor(asset));
    lines.push("```");
    lines.push("");
  }
  return `${lines.join("\n")}\n`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.manifest) {
    console.log(usage());
    return;
  }
  const manifest = JSON.parse(await readFile(args.manifest, "utf8"));
  const output = render(manifest);
  await writeFile(args.out, output, "utf8");
  console.log(path.resolve(args.out));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

