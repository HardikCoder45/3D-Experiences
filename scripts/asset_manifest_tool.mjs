#!/usr/bin/env node

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const requiredFields = ["id", "type", "role", "source", "license", "optimized_file", "fallback"];

function usage() {
  return [
    "Usage:",
    "  node scripts/asset_manifest_tool.mjs init --file ./asset-manifest.json --project Nova",
    "  node scripts/asset_manifest_tool.mjs add --file ./asset-manifest.json --id hero-poster --type image --role hero --source generated --license owned --optimized-file public/assets/images/hero.webp --fallback public/assets/images/hero.webp",
    "  node scripts/asset_manifest_tool.mjs check --file ./asset-manifest.json",
  ].join("\n");
}

function parseArgs(argv) {
  const args = { command: argv[0], file: "asset-manifest.json" };
  for (let i = 1; i < argv.length; i += 1) {
    const key = argv[i];
    const value = argv[i + 1];
    if (key === "--help" || key === "-h") args.help = true;
    else if (key.startsWith("--")) {
      const normalized = key.slice(2).replace(/-([a-z])/g, (_, char) => char.toUpperCase());
      args[normalized] = value;
      i += 1;
    } else {
      throw new Error(`Unknown argument '${key}'`);
    }
  }
  return args;
}

function emptyManifest(project) {
  return {
    schema: "3d-experience-assets/v1",
    project: project || "Untitled Project",
    assets: [],
  };
}

async function readManifest(file, fallbackProject) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return emptyManifest(fallbackProject);
    throw error;
  }
}

async function writeManifest(file, manifest) {
  await mkdir(path.dirname(path.resolve(file)), { recursive: true });
  await writeFile(file, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
}

function check(manifest) {
  const issues = [];
  if (!Array.isArray(manifest.assets)) issues.push("manifest.assets must be an array");
  const seen = new Set();
  for (const [index, asset] of (manifest.assets || []).entries()) {
    for (const field of requiredFields) {
      if (!asset[field]) issues.push(`assets[${index}] '${asset.id || "(missing id)"}' missing ${field}`);
    }
    if (asset.id && seen.has(asset.id)) issues.push(`duplicate asset id '${asset.id}'`);
    if (asset.id) seen.add(asset.id);
    if (asset.expiry_risk === true && !asset.storage_plan) {
      issues.push(`asset '${asset.id}' has expiry_risk but no storage_plan`);
    }
    if (asset.type === "video" && !asset.poster) {
      issues.push(`video asset '${asset.id}' should include poster`);
    }
    if ((asset.type === "model" || asset.type === "glb") && !asset.optimization) {
      issues.push(`3D asset '${asset.id}' should include optimization notes`);
    }
  }
  return issues;
}

function assetFromArgs(args) {
  return {
    id: args.id,
    type: args.type || "image",
    role: args.role || "unspecified",
    source: args.source || "unspecified",
    provider: args.provider || "",
    license: args.license || "unknown",
    prompt: args.prompt || "",
    source_url: args.sourceUrl || "",
    terms_checked_at: args.termsCheckedAt || new Date().toISOString().slice(0, 10),
    original_file: args.originalFile || "",
    optimized_file: args.optimizedFile || "",
    fallback: args.fallback || "",
    poster: args.poster || "",
    optimization: args.optimization || "",
    allowed_use: args.allowedUse || "prototype",
    expiry_risk: args.expiryRisk === "true",
    storage_plan: args.storagePlan || "",
    notes: args.notes || "",
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.command) {
    console.log(usage());
    return;
  }

  if (args.command === "init") {
    await writeManifest(args.file, emptyManifest(args.project));
    console.log(path.resolve(args.file));
    return;
  }

  const manifest = await readManifest(args.file, args.project);

  if (args.command === "add") {
    if (!args.id) throw new Error("--id is required");
    const next = assetFromArgs(args);
    manifest.assets = (manifest.assets || []).filter((asset) => asset.id !== next.id);
    manifest.assets.push(next);
    await writeManifest(args.file, manifest);
    console.log(path.resolve(args.file));
    return;
  }

  if (args.command === "check") {
    const issues = check(manifest);
    if (issues.length) {
      console.error(issues.map((issue) => `- ${issue}`).join("\n"));
      process.exit(1);
    }
    console.log("Asset manifest is valid");
    return;
  }

  throw new Error(`Unknown command '${args.command}'`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

