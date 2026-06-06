# 3D Experience Websites Skill

A Codex skill for designing and building premium immersive 3D, WebGL, AI-asset, and cinematic websites.

Use it for:

- Three.js and React Three Fiber websites
- Spline-first interactive scenes
- GSAP ScrollTrigger and cinematic motion systems
- AI image, video, and 3D asset pipelines
- Product configurators and product storytelling
- WebGL galleries, agency portfolios, SaaS launches, and brand worlds
- MCP/tool workflows for Figma, Blender, GitHub, Vercel, Supabase, storage, and asset generation
- Script-backed asset planning, SVG/logo/icon generation, manifest validation, and optimization planning

## Install

Copy this folder into your Codex skills directory:

```bash
mkdir -p ~/.codex/skills/3d-experience-websites
cp -R . ~/.codex/skills/3d-experience-websites/
```

Then invoke it in Codex:

```text
$3d-experience-websites
```

Example prompt:

```text
Use $3d-experience-websites to design and build a premium immersive 3D website for an AI SaaS product. Research references, define the concept, create the asset plan, implement the first screen, and verify it in browser.
```

## What Is Inside

- `SKILL.md`: core trigger, mission, workflow, and reference map.
- `agents/openai.yaml`: Codex UI metadata.
- `references/research-and-teardowns.md`: how to find and break down beautiful WebGL/3D sites.
- `references/youtube-training-notes.md`: workflow patterns distilled from AI website-build YouTube tutorials.
- `references/build-workflow.md`: end-to-end process from brief to QA.
- `references/creative-direction.md`: visual, motion, hero, and art-direction guidance.
- `references/technical-architecture.md`: R3F/Three/Spline/GSAP architecture patterns.
- `references/advanced-stack-matrix.md`: choosing engines, animation systems, state, physics, and UI libraries.
- `references/tool-catalog.md`: practical tool-by-tool catalog.
- `references/mcp-and-integrations.md`: when to ask for MCPs, API keys, deployment access, storage, or design tools.
- `references/script-toolkit.md`: how to use the bundled scripts.
- `references/puterjs-asset-generation.md`: Puter.js image/video/chat/storage workflows.
- `references/asset-pipelines.md`: image, video, model, texture, Spline, audio, licensing, and optimization pipelines.
- `references/real-example-blueprints.md`: starter recipes for complete 3D experience sites.
- `references/advanced-blueprints.md`: deeper recipes for agency proof sites, configurators, SaaS clarity, galleries, microverses, and case studies.
- `references/performance-accessibility-qa.md`: practical performance and accessibility checklist.
- `references/production-quality-gates.md`: rigorous production gates for complex 3D/media builds.
- `references/prompt-bank.md`: reusable prompts for research, creative direction, assets, build, and QA.
- `references/source-index.md`: research links and search paths used by the skill.
- `scripts/asset_prompt_pack.mjs`: generates JSON/Markdown asset prompt packs from a website brief.
- `scripts/svg_asset_factory.mjs`: creates deterministic SVG logo marks, lockups, icon sets, sprites, and brand patterns.
- `scripts/asset_manifest_tool.mjs`: initializes, appends to, and validates asset manifests.
- `scripts/optimization_plan.mjs`: creates optimization command plans from manifests.
- `scripts/puter_asset_workbench.html`: no-build browser workbench for Puter.js prompt, image, and video generation.

## Script Examples

Generate a prompt pack:

```bash
node scripts/asset_prompt_pack.mjs \
  --brand NovaGrid \
  --industry "AI operations platform" \
  --audience "engineering leaders" \
  --goal "book a demo" \
  --emotion "calm command and trust" \
  --out ./asset-pack
```

Generate starter SVG branding assets:

```bash
node scripts/svg_asset_factory.mjs --kind logo --name NovaGrid --out public/assets/brand
node scripts/svg_asset_factory.mjs --kind icons --name NovaGrid --icons image,video,model,deploy,shield --out public/assets/icons
```

Create and validate an asset manifest:

```bash
node scripts/asset_manifest_tool.mjs init --file asset-manifest.json --project NovaGrid
node scripts/asset_manifest_tool.mjs check --file asset-manifest.json
```

## Design Principles

- Start with business goal, audience, emotion, and conversion.
- Use one strong experience concept before choosing visual effects.
- Make 3D earn its place: explain, dramatize, inspect, or make the brand memorable.
- Keep critical copy, navigation, CTAs, and forms in semantic HTML.
- Generate or source original assets. Do not copy live-site assets, models, shaders, copy, or art direction.
- Plan the asset manifest before coding complex scenes.
- Verify with desktop and mobile browser screenshots, console checks, reduced motion, and canvas nonblank checks.

## Typical Workflow

```text
brief
  -> research and teardown
  -> concept and section story
  -> stack decision
  -> asset manifest
  -> image/video/model generation or sourcing
  -> optimization
  -> implementation
  -> browser QA
  -> deployment-ready report
```

## Notes

This repository contains the skill source, not a generated website. It is meant to be installed into Codex and used as a specialized workflow for building 3D experience websites.
