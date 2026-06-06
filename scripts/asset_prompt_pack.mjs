#!/usr/bin/env node

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

function usage() {
  return [
    "Usage:",
    "  node scripts/asset_prompt_pack.mjs --brand Nova --industry SaaS --audience founders --goal demo --emotion trust --out ./asset-pack",
    "  node scripts/asset_prompt_pack.mjs --brief ./brief.json --out ./asset-pack",
    "",
    "Outputs:",
    "  asset-prompts.json",
    "  asset-prompts.md",
  ].join("\n");
}

function parseArgs(argv) {
  const args = { out: "asset-pack" };
  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i];
    const value = argv[i + 1];
    if (key === "--help" || key === "-h") args.help = true;
    else if (key === "--brief") {
      args.brief = value;
      i += 1;
    } else if (key === "--out") {
      args.out = value;
      i += 1;
    } else if (key.startsWith("--")) {
      args[key.slice(2)] = value;
      i += 1;
    } else {
      throw new Error(`Unknown argument '${key}'`);
    }
  }
  return args;
}

function slug(value) {
  return String(value || "asset")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "asset";
}

async function loadBrief(args) {
  const fromFile = args.brief ? JSON.parse(await readFile(args.brief, "utf8")) : {};
  return {
    brand: args.brand || fromFile.brand || "Untitled Brand",
    industry: args.industry || fromFile.industry || "premium digital product",
    audience: args.audience || fromFile.audience || "high-intent website visitors",
    offer: args.offer || fromFile.offer || "a differentiated product experience",
    goal: args.goal || fromFile.goal || "book a demo",
    emotion: args.emotion || fromFile.emotion || "trust, clarity, and desire",
    style: args.style || fromFile.style || "cinematic, tactile, precise, modern",
    palette: args.palette || fromFile.palette || "deep neutral base, crisp light surfaces, one electric accent",
    heroObject: args["hero-object"] || fromFile.heroObject || "a signature 3D object that visualizes the product promise",
  };
}

function assetPrompts(brief) {
  const base = `${brief.brand} is a ${brief.industry} for ${brief.audience}. The site should drive ${brief.goal} and feel like ${brief.emotion}. Visual style: ${brief.style}. Palette: ${brief.palette}.`;
  return [
    {
      id: "hero-poster",
      type: "image",
      target: "public/assets/images/hero-poster.webp",
      prompt: `${base} Create a premium website hero poster frame. Subject: ${brief.heroObject}. Composition: strong first-viewport image with left third safe area for HTML headline and CTA. Camera: cinematic 35mm, slight depth, product-relevant foreground. Lighting: controlled studio rim light and soft ambient reflections. Materials: glass, brushed metal, translucent panels, or tactile surfaces that fit the brand. Constraints: no text, no logos, no watermark, no copied reference assets, no UI text baked into image.`,
      fallback: "Use as static fallback for hero video or WebGL scene.",
    },
    {
      id: "hero-video-loop",
      type: "video",
      target: "public/assets/videos/hero-loop.mp4",
      prompt: `${base} Generate a 4 to 8 second muted seamless hero loop from the approved hero poster. Motion: slow camera dolly, subtle object assembly, atmospheric particles only if they explain the product. Keep the HTML text safe area calm and readable. Constraints: no hard cuts, no readable text, no logos, no fast flicker, no copyrighted visual references.`,
      fallback: "Use hero-poster.webp for reduced motion and slow networks.",
    },
    {
      id: "hero-model",
      type: "model",
      target: "public/assets/models/hero-object.glb",
      prompt: `${base} Create one original 3D hero object with a bold readable silhouette for mobile. Object: ${brief.heroObject}. Style: clean production-ready geometry, separated meaningful parts, PBR materials, no tiny tangled details, no text, no logo. Export target: GLB after Blender cleanup. Keep named parts for scroll animation and material changes.`,
      fallback: "Use hero-poster.webp if GLB fails or device is low power.",
    },
    {
      id: "brand-logo-mark",
      type: "svg",
      target: "public/assets/brand/logo-mark.svg",
      prompt: `${base} Create a vector-friendly logo mark for ${brief.brand}. It should be simple, geometric, memorable at 24px, and usable as an SVG. Avoid gradients that depend on raster rendering. Avoid literal copied symbols from competitors.`,
      fallback: "Use scripts/svg_asset_factory.mjs for deterministic placeholder SVG.",
    },
    {
      id: "icon-set",
      type: "svg",
      target: "public/assets/icons/",
      prompt: `${base} Create a cohesive line icon set for sections: product mechanism, generated assets, 3D model, deployment, security, performance, collaboration. Style: same stroke width, rounded caps, simple geometry, no filled clipart, no text.`,
      fallback: "Use scripts/svg_asset_factory.mjs --kind icons.",
    },
    {
      id: "material-texture",
      type: "texture",
      target: "public/assets/textures/signature-surface.webp",
      prompt: `${base} Create a subtle seamless material texture for a WebGL hero object. It should tile cleanly, work as roughness/color detail, and avoid busy high-contrast patterns. No text, no logo, no scene lighting baked in.`,
      fallback: "Use Poly Haven or a flat procedural material.",
    },
    {
      id: "product-ui-proof",
      type: "image",
      target: "public/assets/images/product-proof.webp",
      prompt: `${base} Create a credible product UI proof image or screenshot-style mockup. It must show believable workflow structure, not random tiny unreadable text. Use clear panels, charts, statuses, and action states. Keep final website copy in HTML, not baked into the image.`,
      fallback: "Build product proof as HTML/CSS cards.",
    },
    {
      id: "ambient-sound",
      type: "audio",
      target: "public/assets/audio/ambient-loop.mp3",
      prompt: `${base} Optional short ambient sound loop for user-controlled playback. Mood: quiet, premium, unobtrusive. No vocals, no sudden hits, no required information. Must be muted/off by default and user-controlled.`,
      fallback: "No audio.",
    },
  ];
}

function markdown(brief, prompts) {
  const lines = [
    `# Asset Prompt Pack: ${brief.brand}`,
    "",
    "## Brief",
    "",
    `- Brand: ${brief.brand}`,
    `- Industry: ${brief.industry}`,
    `- Audience: ${brief.audience}`,
    `- Offer: ${brief.offer}`,
    `- Goal: ${brief.goal}`,
    `- Emotion: ${brief.emotion}`,
    `- Style: ${brief.style}`,
    `- Palette: ${brief.palette}`,
    `- Hero object: ${brief.heroObject}`,
    "",
    "## Prompts",
    "",
  ];

  for (const item of prompts) {
    lines.push(`### ${item.id}`);
    lines.push("");
    lines.push(`- Type: ${item.type}`);
    lines.push(`- Target: \`${item.target}\``);
    lines.push(`- Fallback: ${item.fallback}`);
    lines.push("");
    lines.push("```text");
    lines.push(item.prompt);
    lines.push("```");
    lines.push("");
  }

  return `${lines.join("\n")}\n`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(usage());
    return;
  }

  const brief = await loadBrief(args);
  const prompts = assetPrompts(brief);
  const outDir = path.resolve(args.out);
  await mkdir(outDir, { recursive: true });

  const data = {
    created_by: "3d-experience-websites/scripts/asset_prompt_pack.mjs",
    brief,
    assets: prompts,
  };

  await writeFile(path.join(outDir, "asset-prompts.json"), `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await writeFile(path.join(outDir, "asset-prompts.md"), markdown(brief, prompts), "utf8");
  console.log(outDir);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

