# YouTube Training Notes

Use this reference when the user provides YouTube, short-form tutorials, AI-agent website-build videos, or "clone this award site" inspiration. The job is not to copy a live site. The job is to extract a repeatable production workflow, replace proprietary assets with original assets, and rebuild the pattern with a new brand and goal.

## Inspection Snapshot

Snapshot date: 2026-06-06.

The user-provided videos inspected for this skill:

| Video | Channel | What was inspected | Use as evidence for |
| --- | --- | --- | --- |
| https://youtu.be/zLBxhiWU_Dg | Shreyas Raj | Public metadata and auto-caption transcript | Fast AI-assisted 3D site workflow, GitHub/Vercel deployment loops, generated 3D model handoff |
| https://youtu.be/j74kjYvzzLk | Sameer Vish | Public metadata and auto-caption transcript | Award-site teardown workflow, screenshot-driven prompting, reference-to-asset generation |
| https://youtu.be/kYaj4pXU05w | Darsh Jain | Public metadata only; transcript request hit HTTP 429 | Title-level signal only; do not claim transcript-level specifics |
| https://youtu.be/T1VOVArT9YI | Viktor Oddy | Public metadata and auto-caption transcript | AI agent sales workflow, reference screenshots, Figma/GitHub/Vercel style handoff |
| https://youtu.be/nhibi9TRgNc | Jack Roberts | Public metadata and auto-caption transcript | AntiGravity plus Spline workflow, MCP/asset integration, skill-like repeatability |

Useful transcript signal frequencies from the four available captions:

| Video theme | High-frequency signals |
| --- | --- |
| AntiGravity plus Spline | 3D, prompt, image, Spline, video, assets, scroll, GitHub, screenshot, MCP, deploy |
| AI animated website sales | video, image, prompt, screenshot, AntiGravity, Figma, animation, GitHub |
| Award-site clone tutorial | video, asset, prompt, scroll, screenshot, image, MCP, Cursor, animation, 3D |
| Fast 3D AI site build | 3D, GitHub, model, prompt, asset, video, deploy, screenshot |

Interpretation:

- The tutorials repeatedly fail or slow down when the coding agent has no real assets. Treat assets as the first-class build input.
- Screenshots are the strongest bridge between inspiration and implementation. Capture reference sections, then describe layout, camera, asset roles, and motion beats.
- AI coding agents do better when asset generation, model sourcing, and deployment are separated into explicit phases.
- The "make it like this" request should become: "extract the interaction pattern, generate original assets, rebuild for this user's brand."

## Tutorial-Derived Build Sequence

Use this as the default sequence for AI-assisted 3D experience sites:

```text
1. Brief the business, audience, conversion goal, and desired emotion.
2. Collect 3 to 8 references or screenshots.
3. Teardown each reference into layout, scene, motion, asset, and stack patterns.
4. Write an original experience concept and section-by-section story.
5. Create the asset manifest before coding.
6. Generate or source hero stills, videos, 3D models, textures, and icons.
7. Optimize assets and place them in stable project paths.
8. Ask the coding agent to implement with exact paths, scene roles, and motion beats.
9. Open the site in a browser and capture screenshots.
10. Feed screenshot differences back into iteration prompts.
11. Build, deploy preview, inspect logs, and fix production-only asset issues.
```

Never let step 8 start before step 5 exists on substantial builds.

## What To Extract From A Video

When learning from a tutorial, write notes in this exact structure:

```md
Source:
Title:
Channel:
Inspection level: watched / transcript / metadata / article summary

Build promise:
What they made:
Tools named:
Input assets:
Generated assets:
External connections:
Step sequence:
Useful prompt pattern:
Visual techniques:
Motion techniques:
Deployment flow:
Gaps or risks:
How to adapt originally:
```

Do not use a tutorial as authority for current API details. Check official docs for actual code, SDK names, auth rules, and export behavior.

## Patterns Seen Across The Videos

### Asset-First AI Website Building

Problem:
- AI website builders can produce layout and code quickly, but they often invent vague placeholders when asked to create 3D assets, video loops, exact product imagery, or cinematic transitions.

Better process:
- Create assets outside the page generator.
- Give the coding agent exact filenames, dimensions, roles, and fallback behavior.
- Use browser screenshots after each run to tell the agent what is visibly wrong.

Implementation prompt shape:

```text
Before writing UI code, create an asset manifest with every required image, video, GLB, texture, HDRI, font, and icon. Mark each as provided, generated, sourced, or placeholder. Do not implement the final scene until the hero still, hero loop, and primary 3D model paths are defined.
```

### Screenshot-To-Original-Asset Workflow

Use when the user says "make something like this site/video":

1. Capture screenshots of the reference sections.
2. Identify the role of each image, video, or 3D object.
3. Generate original still frames with the same composition logic but a different subject, palette, and brand world.
4. Use image-to-video tools only after the still frame is strong.
5. Build with the generated original assets, not the reference assets.

Prompt:

```text
Study this screenshot only for composition and motion grammar. Create an original hero frame for [brand] with [subject], [camera], [lighting], [materials], [safe area], and no text or logos. Do not reproduce the original site's brand, objects, layout exactly, colors exactly, or proprietary art.
```

### AI Image And Video Loop Strategy

Use image tools for:
- Hero poster frames.
- Section transition frames.
- Product mood stills.
- Texture sources that will be further cleaned.
- Storyboard frames for video generation.

Use video tools for:
- 4 to 8 second muted hero loops.
- Cloud, fabric, liquid, particle, product-reveal, or portal transitions.
- Scroll-section interstitials.

Avoid:
- Essential copy inside generated media.
- Long video that delays first paint.
- Busy motion behind CTAs.
- Provider URLs as permanent production assets.

### AI 3D Model Strategy

Tutorials may mention generated 3D services by informal names. Treat the production category as:

- Spline AI for fast scene drafts and designer-authored interactive objects.
- Meshy, Tripo, Hunyuan3D, Hyper3D/Rodin, or similar for prompt/reference-to-3D.
- Blender for cleanup, pivots, scale, materials, decimation, animation cleanup, and export.
- glTF-Transform for inspection and optimization.
- React Three Fiber or Three.js for code integration.

Rules:
- Strong silhouette beats high detail.
- Generated topology must be cleaned before shipping.
- Use GLB in the app, not raw FBX/OBJ source.
- Preserve named nodes and materials when configurator or scroll choreography depends on them.

### Spline Plus AI Agent Workflow

Good for:
- Speed.
- Designer-owned 3D.
- Portfolio scenes.
- Hero objects with simple hover/click states.
- Scenes that are easier to author visually than in code.

Workflow:

```text
1. Define scene purpose and object hierarchy.
2. Generate or design the Spline scene.
3. Name objects and states for interaction.
4. Export React/Next.js code or use the Spline viewer.
5. Lazy-load Spline inside the page.
6. Keep text, nav, CTAs, and forms in HTML.
7. Add static poster fallback for slow devices and reduced motion.
8. Verify mobile crop, pointer events, and load cost.
```

Avoid:
- Letting Spline own page copy and navigation.
- Shipping a heavy scene without a fallback.
- Exposing private Spline tokens in client code.

### GitHub And Vercel Handoff

Tutorials often use GitHub as an easy code and asset bridge. That is fine for demos, but production should be cleaner.

Demo acceptable:
- Commit source code and small public assets to GitHub.
- Deploy with Vercel preview.
- Use GitHub links only for review and collaboration.

Production preferred:
- Keep assets under the project `public/` folder when small and versioned.
- Use Vercel Blob, S3, R2, Supabase Storage, or a CDN for large generated images/video/models.
- Do not hotlink temporary AI-provider URLs.
- Set correct cache headers, MIME types, CORS, and preload strategy.

### MCP And External Tool Pattern

The videos repeatedly point toward connected tools rather than isolated prompts.

Useful connections:
- Browser/Playwright for screenshots, console errors, visual QA, and mobile checks.
- Figma MCP when the real design file exists and the task is design-to-code.
- Spline integration when the user already has or wants a Spline scene.
- GitHub for repo/PR/deploy workflows.
- Vercel for preview/prod deployment, logs, and environment variables.
- Supabase for Auth, storage, forms, saved generations, lead capture, or realtime state.
- TestSprite or similar autonomous QA only after the app has stable flows to test.
- Blender tools for model cleanup and render/export.

Read `mcp-and-integrations.md` before asking the user to connect anything.

## Video-Inspired Visual Recipes

### Cinematic Cloud Or Portal Transition

Use for:
- AI, travel, event, spirituality, luxury, gaming, creative agency.

Assets:
- Start frame.
- End frame.
- Short image-to-video transition.
- Poster fallback.

Build:
- Use video as a section transition.
- Pin only if the narrative needs it.
- Keep foreground copy in HTML.
- Disable or replace for reduced motion.

### Scroll-Triggered Plane Morph

Use for:
- Editorial galleries, product showcases, SaaS feature walkthroughs.

Build:
- Images become WebGL planes.
- Scroll progress drives camera, plane z-depth, shader reveal, and DOM captions.
- Use semantic HTML image list as fallback.

### Rotating Globe Or Network Object

Use for:
- Global data, infra, cybersecurity, logistics, AI network.

Build:
- R3F sphere or GLB globe.
- Instanced points/arcs.
- DOM value props anchored around it.
- Mobile uses static render or simplified point cloud.

### Product Interface As 3D Stage

Use for:
- SaaS websites.

Build:
- Use real app screenshots when available.
- Convert screenshots into planes only for cinematic sections.
- Preserve readable HTML UI sections for product credibility.
- Use camera push and panel assembly to explain workflow.

## Heavy Prompt Template

Use this prompt when an agent must study a video/reference and build a site:

```text
You are building an original premium 3D/WebGL website inspired by the reference workflow, not copying its assets or brand.

Inputs:
- Business: [business]
- Audience: [audience]
- Conversion goal: [goal]
- Reference links/screenshots: [links]
- Existing stack: [stack]
- Provided assets: [assets]
- External tools available: [tools]

First produce:
1. Reference teardown table: first viewport, scene type, motion grammar, asset strategy, stack clues, and risks.
2. Original experience concept in one sentence.
3. Section narrative with camera/motion beats.
4. Asset manifest with source, license, prompt/URL, target size, optimization, integration path, and fallback.
5. Implementation architecture: DOM, canvas islands, state, scroll system, asset loaders, and performance tiers.

Then implement:
- Keep text/nav/forms in HTML.
- Use full-bleed or integrated 3D, not a decorative preview card.
- Lazy-load below-fold 3D/media.
- Cap DPR and provide reduced-motion fallbacks.
- Verify with desktop/mobile browser screenshots, console checks, and canvas pixel checks.

Do not:
- Copy reference assets, proprietary models, exact copy, exact brand colors, or exact layout.
- Ship temporary provider URLs.
- Hide essential information inside canvas or generated images.
```

