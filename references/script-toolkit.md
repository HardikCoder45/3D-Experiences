# Script Toolkit

Use these bundled scripts when a task needs repeatable asset planning, deterministic vector placeholders, manifest discipline, optimization command plans, or an in-browser Puter.js generation workbench.

Run scripts with Node from the skill directory or copy them into the project. They are dependency-free unless a generated optimization command explicitly calls optional external tools such as `ffmpeg`, `gltf-transform`, `magick`, `svgo`, or `gltfjsx`.

## Script Index

| Script | Purpose | When to use |
| --- | --- | --- |
| `scripts/asset_prompt_pack.mjs` | Creates a JSON/Markdown prompt pack for image, video, model, logo, icon, texture, UI proof, and audio assets | At the start of a new premium website build |
| `scripts/svg_asset_factory.mjs` | Generates deterministic SVG logo marks, lockups, icon sets, sprites, and patterns | When placeholders or original vector assets are needed without AI image generation |
| `scripts/asset_manifest_tool.mjs` | Initializes, appends to, and validates a production asset manifest | Before coding complex 3D/media scenes |
| `scripts/optimization_plan.mjs` | Produces optimization commands from the asset manifest | Before final QA or deployment |
| `scripts/puter_asset_workbench.html` | Browser Puter.js prompt/image/video workbench | When the website or workflow should generate assets with Puter.js |

## Asset Prompt Pack

Create prompts from CLI fields:

```bash
node scripts/asset_prompt_pack.mjs \
  --brand NovaGrid \
  --industry "AI operations platform" \
  --audience "engineering leaders" \
  --goal "book a demo" \
  --emotion "calm command and trust" \
  --style "cinematic, precise, glass-and-metal" \
  --hero-object "a spatial AI command core" \
  --out ./asset-pack
```

Or from `brief.json`:

```json
{
  "brand": "NovaGrid",
  "industry": "AI operations platform",
  "audience": "engineering leaders",
  "goal": "book a demo",
  "emotion": "calm command and trust",
  "style": "cinematic, precise, glass-and-metal",
  "heroObject": "a spatial AI command core"
}
```

```bash
node scripts/asset_prompt_pack.mjs --brief brief.json --out ./asset-pack
```

Outputs:
- `asset-prompts.json`
- `asset-prompts.md`

Use those prompts with built-in image generation, Puter.js, OpenAI Images, Runway/Luma/Kling, Meshy/Tripo/Rodin, Spline AI, or a manual design workflow.

## SVG Asset Factory

Generate a logo mark and lockup:

```bash
node scripts/svg_asset_factory.mjs \
  --kind logo \
  --name NovaGrid \
  --palette "#101014,#f5f7fb,#42d9ff,#8b5cf6" \
  --out public/assets/brand
```

Generate icons and an SVG sprite:

```bash
node scripts/svg_asset_factory.mjs \
  --kind icons \
  --name NovaGrid \
  --icons image,video,model,deploy,shield,wands,code,storage,globe,workflow \
  --palette "#101014,#f5f7fb,#42d9ff" \
  --out public/assets/icons
```

Generate a brand pattern:

```bash
node scripts/svg_asset_factory.mjs \
  --kind pattern \
  --name NovaGrid \
  --palette "#101014,#f5f7fb,#42d9ff,#8b5cf6" \
  --out public/assets/brand
```

Rules:
- Treat outputs as original deterministic placeholders unless the user approves them as final branding.
- For serious logo work, use them as a starting point and refine manually.
- Keep SVGs accessible when used inline: add labels/titles in consuming code where needed.

## Asset Manifest Tool

Initialize:

```bash
node scripts/asset_manifest_tool.mjs init --file asset-manifest.json --project NovaGrid
```

Add asset:

```bash
node scripts/asset_manifest_tool.mjs add \
  --file asset-manifest.json \
  --id hero-poster \
  --type image \
  --role "above-fold hero poster" \
  --source generated \
  --provider "Puter.js or image tool" \
  --license owned \
  --original-file assets-source/hero-poster.png \
  --optimized-file public/assets/images/hero-poster.webp \
  --fallback public/assets/images/hero-poster.webp \
  --allowed-use public-web
```

Check:

```bash
node scripts/asset_manifest_tool.mjs check --file asset-manifest.json
```

The check fails when required fields are missing, duplicate IDs exist, videos lack posters, models lack optimization notes, or expiring provider URLs lack a storage plan.

## Optimization Plan

Generate a command checklist from the manifest:

```bash
node scripts/optimization_plan.mjs --manifest asset-manifest.json --out optimization-plan.md
```

The output includes command templates for:
- `magick` image conversion/resizing
- `ffmpeg` video compression and poster export
- `gltf-transform` model inspection/optimization
- `gltfjsx` R3F component generation
- `svgo` SVG optimization
- audio compression

Do not run commands blindly. Check that each optional tool is installed, that source paths are correct, and that rights/license fields are filled.

## Puter Asset Workbench

Open:

```bash
open scripts/puter_asset_workbench.html
```

If GUI opening is unavailable, serve the folder with any local static server and open the HTML file in a browser.

Use it to:
- Refine prompts with `puter.ai.chat()`.
- Generate images with `puter.ai.txt2img()`.
- Generate videos with `puter.ai.txt2vid()` when available.
- Save selected outputs to Puter FS.
- Export a manifest JSON for generated outputs.

Rules:
- Puter outputs are drafts until optimized and rights/provider terms are reviewed.
- Save selected outputs to durable project storage before production.
- Do not keep final production assets only at temporary provider URLs.

## Recommended Script Flow

```text
1. Generate prompt pack.
2. Generate deterministic SVG placeholders if brand/vector assets are missing.
3. Initialize asset manifest.
4. Generate/source assets with Puter.js, built-in tools, external providers, user files, or licensed libraries.
5. Add selected assets to the manifest.
6. Generate optimization plan.
7. Optimize assets.
8. Integrate into website.
9. Run production quality gates.
```

