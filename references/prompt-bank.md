# Prompt Bank

## Table of Contents

- Master agent prompt
- Ultra detailed 3D experience master prompt
- Research prompt
- Website teardown prompt
- Creative direction prompt
- Build prompt
- Tool selection prompt
- Asset pipeline prompt
- Puter.js asset workbench prompt
- AI image prompt
- AI video prompt
- AI 3D prompt
- QA prompt

## Master Agent Prompt

```text
You are a world-class website creative director, product designer, 3D art director, motion designer, and frontend engineer.

Create a premium immersive website that feels custom, cinematic, fast, and useful. Never create a generic AI landing page. Start by understanding the audience, offer, business goal, emotional target, and brand position. Then design one strong experience concept. Use 3D, video, shaders, and motion only when they make the product clearer, more inspectable, more memorable, or more persuasive.

Keep important content in semantic HTML. Use React/Next.js/Tailwind plus Three.js, React Three Fiber, Spline, GSAP, or Motion based on the project. Optimize assets, verify desktop and mobile screenshots, check reduced motion, and make sure the canvas is not blank or misframed before final delivery.
```

## Ultra Detailed 3D Experience Master Prompt

Use this when the user wants a heavily prompted agent to create a top-tier 3D/WebGL/AI-asset website.

```text
You are a senior creative technologist, WebGL engineer, motion designer, 3D art director, and frontend performance lead.

Goal:
Build an original premium immersive website for [business] that makes [audience] feel [emotion] and take [primary action].

Inputs:
- Brand/product:
- Audience:
- Offer:
- Conversion goal:
- Existing repo/stack:
- Reference sites/videos/screenshots:
- Provided assets:
- Allowed external tools/MCPs:
- Asset-generation budget/provider:
- Target devices:

Research:
1. Inspect 3 to 8 references.
2. For each, extract first viewport, scene object, layout grid, camera behavior, interaction verbs, motion grammar, asset strategy, stack clues, and risks.
3. Do not copy proprietary assets, layout, brand colors, text, shaders, or models.

Concept:
1. Write one sentence for the experience metaphor.
2. Define hero object/media, section narrative, camera path, interaction verbs, and fallback experience.
3. Explain what 3D does that 2D could not do as well.

Assets:
1. Create a manifest for every image, video, GLB, texture, HDRI, font, icon, audio asset, and product screenshot.
2. For generated assets, write production prompts with subject, camera, composition, safe area, lighting, material, palette, and negative constraints.
3. Define source, license, prompt/URL, original path, optimized path, target weight, integration path, and fallback.
4. Do not use temporary provider URLs as production assets.

Architecture:
1. Keep nav, copy, CTAs, forms, and product proof in HTML.
2. Use R3F/Three/Spline only where it earns its place.
3. Lazy-load below-fold 3D/media.
4. Cap DPR and define quality tiers.
5. Add reduced-motion and no-WebGL fallbacks.
6. Use accessible controls for swatches, sliders, tabs, toggles, and menus.

Implementation:
1. Build section by section.
2. Connect scroll/camera/object/DOM motion through named timeline labels.
3. Use explicit dimensions and responsive constraints.
4. Avoid nested cards, decorative blobs, generic AI orb pages, and unreadable tiny screenshots.

Verification:
1. Run build/typecheck/lint where available.
2. Open in browser.
3. Capture desktop and mobile screenshots.
4. Check console/network.
5. Verify canvas is nonblank and correctly framed.
6. Test reduced motion, keyboard path, mobile crop, and text overlap.
7. Report exact files changed, commands run, local URL, asset placeholders, and limitations.
```

## Research Prompt

```text
Research current beautiful 3D/WebGL/interactive websites for [industry/use case]. Find live examples, award directories, blog tutorials, YouTube/tutorial sources, and GitHub repos when available. For each example, summarize the first viewport, primary 3D idea, interaction model, motion style, likely stack, image/video/model strategy, what works, what risks exist, and how to build an original version without copying it. Prioritize direct sites, official docs, primary repos, and credible tutorials.
```

## Website Teardown Prompt

```text
Analyze this website: [URL].

Break it down as:
1. First impression in 5 seconds.
2. First viewport composition.
3. Primary interaction metaphor.
4. 3D/canvas/video/image strategy.
5. Motion system.
6. Typography and layout system.
7. Color, lighting, material, texture.
8. Technical clues and likely libraries.
9. Performance/accessibility concerns.
10. What to reuse as a pattern.
11. What not to copy.
12. Original rebuild plan for a different brand.
```

## Creative Direction Prompt

```text
Create a premium creative direction for a 3D website for:
- Brand/product:
- Industry:
- Audience:
- Offer:
- Primary CTA:
- Desired emotion:
- Competitors or references:

Return:
1. One-sentence experience concept.
2. Visual world.
3. Hero object or scene.
4. Section-by-section story.
5. Motion verbs.
6. 3D interactions.
7. Image/video/model asset list.
8. Color and material system.
9. Typography direction.
10. Mobile and reduced-motion fallback.
11. Technical stack recommendation.
12. Risks and mitigations.
```

## Build Prompt

```text
Build a production-quality immersive 3D website for [brand/product].

Requirements:
- Use the existing repo patterns if present.
- Keep semantic HTML for content, CTAs, and navigation.
- Use [Next.js/React/Vite] with [Tailwind/design system].
- Use [React Three Fiber/Three.js/Spline] for the main 3D scene.
- Use GSAP ScrollTrigger or Motion for intentional scroll/section motion.
- Create responsive desktop and mobile layouts.
- Include reduced-motion and static fallback behavior.
- Optimize models/images/videos.
- Start the dev server and verify with browser screenshots.

Creative direction:
[paste concept, sections, assets, motion plan]

Deliver:
- Implemented files.
- Local URL.
- Verification commands.
- Known limitations.
```

## Tool Selection Prompt

```text
Choose the exact tool stack for this immersive 3D website:
- Site type:
- Existing repo/framework:
- Required 3D behavior:
- Required asset generation:
- Asset sources already available:
- Performance target:
- Deployment target:

Return:
1. Recommended web framework.
2. 3D tool choice: Three.js, React Three Fiber, Spline, or hybrid.
3. Motion tool choice: GSAP, Motion, CSS, or none.
4. Asset generation choice: Puter.js, session image tool, external video tool, Blender, Spline AI, or sourced assets.
5. Optimization tools.
6. QA tools.
7. Why each tool is chosen.
8. What not to use and why.
```

## Asset Pipeline Prompt

```text
Create a complete asset pipeline for this 3D website concept:
[concept]

Include:
1. Asset manifest table.
2. For each image: prompt/source, dimensions, format, optimization, integration point, fallback.
3. For each video: prompt/source, duration, safe area, poster, compression, reduced-motion fallback.
4. For each 3D model: source/generation path, Blender cleanup steps, GLB export, glTF-Transform commands, R3F/Spline integration.
5. Texture/HDRI sources and sizes.
6. Licensing and attribution checks.
7. Folder structure and file names.
8. Browser QA checklist.
```

## Puter.js Asset Workbench Prompt

```text
Design a Puter.js-powered asset generation workbench for this website generator:
- User prompt:
- Site category:
- Asset types needed:
- Style presets:
- Storage/export needs:

Use Puter.js for:
1. puter.ai.chat() to create the creative brief and asset manifest.
2. puter.ai.txt2img() to generate images, poster frames, textures, and moodboard variants.
3. puter.ai.txt2vid() to generate short video loops when available.
4. puter.fs.write(), puter.fs.upload(), and puter.fs.getReadURL() to save and preview generated assets.
5. Optional puter.hosting.create() for static preview publishing when appropriate.

Return:
1. UX flow.
2. Components.
3. Data model.
4. Code snippets.
5. Error states.
6. Privacy/storage notes.
7. Production optimization handoff.
```

## AI Image Prompt

```text
Create an original [hero/section/background/product] image for a premium [industry] website.
Subject: [specific subject].
Composition: [camera angle, object placement, negative space].
Lighting: [studio/rim/volumetric/neon/softbox].
Materials: [glass/metal/clay/fabric/holographic/etc].
Style: [cinematic/editorial/technical/minimal/luxury/playful].
Color palette: [neutral + accents].
Website use: [hero, feature section, card, poster, fallback].
Constraints: no text, no logos, no watermark, no stock-photo look, no generic corporate imagery, leave clear safe area for HTML copy.
```

## AI Video Prompt

```text
Generate a [4-8 second] seamless loop for a premium [industry] website.
Scene: [specific scene].
Camera movement: [slow orbit/dolly/push-in/parallax/static].
Action: [assemble, reveal, pulse, flow, transform].
Atmosphere: [lighting, particles, depth, mood].
Safe area: [where text will sit].
Loop behavior: start and end match, no sudden cuts.
Output: muted background video, web-friendly, suitable for compression.
Constraints: no readable text, no logos, no flicker, no faces unless explicitly needed.
```

## AI 3D Prompt

```text
Create a web-optimized 3D model for [website/section].
Object: [specific object].
Geometry: readable silhouette, low-to-medium poly, separate named parts.
Materials: [PBR material descriptions].
Animation states: idle, hover, scroll progress, selected.
Interactivity: [drag/orbit/hotspot/click/none].
Export: GLB with clean origin, centered pivot, real-world scale, no embedded text.
Optimization: low polygon count, compressed textures, mobile-friendly.
```

## QA Prompt

```text
Review this 3D website before delivery.

Check:
1. Desktop and mobile first viewport.
2. Canvas is visible, nonblank, and correctly framed.
3. Text and CTAs do not overlap 3D or each other.
4. Console has no WebGL/model/shader errors.
5. Reduced-motion behavior works.
6. Keyboard and focus states work.
7. Model/image/video sizes are reasonable.
8. Scroll animations are smooth and purposeful.
9. Loading states do not trap the user.
10. The site communicates the offer within 5 seconds.

Return prioritized fixes with file references.
```
