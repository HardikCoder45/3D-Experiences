# Asset Pipelines

## Table of Contents

- Master pipeline
- External asset workflows
- Image pipeline
- Video pipeline
- 3D model pipeline
- Texture and HDRI pipeline
- Spline pipeline
- Character animation pipeline
- Product UI pipeline
- File naming and folders
- Asset manifest
- Rights and API key rules

## Master Pipeline

Use this pipeline for every premium 3D website:

```text
User/business prompt
  -> creative brief
  -> experience concept
  -> section map
  -> asset manifest
  -> generate/source assets
  -> license/rights check
  -> optimize assets
  -> integrate into code
  -> browser QA
  -> production deployment
```

Never code a complex 3D site before an asset manifest exists.

For repeatable setup, use `script-toolkit.md` and the bundled scripts to generate prompt packs, deterministic SVG placeholders, asset manifests, and optimization plans.

## External Asset Workflows

Choose one of these workflows before asking for API keys or external MCP connections. Read `mcp-and-integrations.md` when access is required.

### In-App User Generation

Use when the website itself should generate assets for visitors.

```text
user prompt
  -> puter.ai.chat() prompt refinement
  -> puter.ai.txt2img() or puter.ai.txt2vid()
  -> Puter FS write/upload
  -> getReadURL preview/export
  -> optional download into production repo for curated outputs
```

Best for:
- Prompt workbenches.
- AI studio demos.
- User-owned generated moodboards.
- No-backend prototypes.

Limits:
- Treat generated output as draft until optimized and reviewed.
- Do not assume Puter provider options are identical across time; check current docs.

### Premium Hero Still

Use when a site needs a high-quality first impression.

```text
creative direction
  -> image prompt with safe area
  -> OpenAI Images / Midjourney / Ideogram / fal / Replicate / local generator
  -> select strongest product-relevant frame
  -> edit/crop for desktop and mobile
  -> export AVIF/WebP
  -> add poster/fallback manifest entry
```

Prompt requirements:
- Subject.
- Brand/world.
- Camera.
- Composition and safe area.
- Lighting.
- Materials.
- Negative constraints: no text, no logos, no copied reference assets.

### Cinematic Loop

Use when movement communicates the concept better than a still.

```text
approved still frame
  -> image-to-video via Runway / Luma / Kling / Veo / Puter.js where supported
  -> 4 to 8 second loop
  -> trim and stabilize
  -> compress MP4/WebM
  -> create poster
  -> reduced-motion static fallback
```

Compression example:

```bash
ffmpeg -i hero-loop.mov -an -vf "scale=1920:-2,fps=30" -c:v libx264 -crf 24 -movflags +faststart hero-loop.mp4
```

### Generated 3D Model

Use when the site needs an original object faster than manual modeling.

```text
prompt or reference image
  -> Meshy / Tripo / Hunyuan3D / Hyper3D-Rodin / Spline AI
  -> GLB/FBX/OBJ draft
  -> Blender cleanup
  -> material simplification
  -> GLB export
  -> glTF-Transform inspect/optimize
  -> R3F/Three/Spline integration
```

Rules:
- Prefer simple strong silhouettes.
- Clean generated topology before shipping.
- Remove hidden geometry.
- Keep source files outside `public/`.
- Preserve named nodes/materials required by code.

### Spline-First Scene

Use when a visual 3D scene needs to be built quickly or maintained by a designer.

```text
experience concept
  -> Spline AI/manual scene
  -> object naming and states
  -> interaction setup
  -> performance check
  -> React/Next export or viewer embed
  -> lazy-load in app
  -> poster fallback
```

Rules:
- Keep page copy, navigation, forms, and SEO outside Spline.
- Do not expose private Spline tokens client-side.
- Test mobile crop and pointer events.

### Licensed Model

Use when realism matters or the user provides an asset source.

```text
user file / Sketchfab / Poly Haven / marketplace
  -> license check
  -> manifest entry
  -> Blender cleanup
  -> GLB export
  -> glTF optimization
  -> browser QA
```

Do not use non-downloadable models or uncertain licenses for production.

### Character Animation

Use only when a character improves the story.

```text
humanoid character
  -> Mixamo or rig/animation source
  -> FBX animation
  -> Blender retarget/cleanup
  -> GLB with selected animation clips
  -> Drei useAnimations
```

### Audio And Sound Design

Use only when sound has user value and can be controlled.

Sources:
- User-provided audio.
- ElevenLabs or similar for generated voice/SFX where licensed.
- Freesound or stock libraries with license tracking.

Rules:
- Never autoplay audible audio.
- Provide mute/pause controls.
- Do not make audio required for comprehension.

## Image Pipeline

Use for hero renders, posters, moodboards, feature art, background images, and thumbnails.

1. Define role:
   - Is the image explaining product value, creating mood, serving as poster, or supporting a section?

2. Write prompt:
   - Subject
   - Camera
   - Composition
   - Safe area for text
   - Lighting
   - Materials
   - Palette
   - Constraints

3. Generate:
   - Use Puter.js `puter.ai.txt2img()` when generation must happen inside the website.
   - Use the session's image generation tool when creating project assets during development.

4. Select:
   - Choose based on product clarity, text safe area, mobile crop, and originality.

5. Optimize:
   - Convert to WebP/AVIF.
   - Resize to actual maximum display size.
   - Keep poster frames light.

6. Integrate:
   - Use `img`, framework image components, CSS background only for decorative assets, or video poster.
   - Keep important copy outside the image.

7. Verify:
   - Desktop crop.
   - Mobile crop.
   - Contrast behind text.
   - File size.

Example:

```md
Asset: hero-command-core.webp
Role: first-viewport product metaphor
Generation: Puter.js txt2img
Prompt: glass AI command core, left safe area, no text
Optimization: 2400px wide WebP, under 500 KB target
Integration: background image behind HTML copy and R3F particle overlay
Fallback: neutral gradient and static SVG grid
```

## Video Pipeline

Use for cinematic hero loops, section transitions, and product mood loops.

1. Storyboard:
   - Start frame, middle action, end frame.
   - Define whether loop must be seamless.

2. Generate or source:
   - Use Puter.js `puter.ai.txt2vid()` when in-browser generation is required.
   - Use external AI video tools for higher-control production loops.

3. Constrain:
   - 4 to 8 seconds for hero loops.
   - No text, logos, or hard cuts.
   - Keep safe area for HTML.

4. Post-process:
   - Trim.
   - Stabilize if needed.
   - Export MP4 and optionally WebM.
   - Remove audio for background loops.
   - Create poster.

5. Integrate:

```tsx
<video
  className="absolute inset-0 h-full w-full object-cover"
  autoPlay
  muted
  loop
  playsInline
  poster="/assets/hero-poster.webp"
>
  <source src="/assets/hero-loop.webm" type="video/webm" />
  <source src="/assets/hero-loop.mp4" type="video/mp4" />
</video>
```

6. Verify:
   - Autoplay behavior.
   - Mobile performance.
   - Poster before video loads.
   - Text contrast.
   - Reduced-motion fallback.

## 3D Model Pipeline

Use for hero objects, product configurators, explorable worlds, characters, and 3D icons.

1. Source:
   - User model
   - Generated model
   - Sketchfab licensed model
   - Blender-created model
   - Spline scene

2. Clean:
   - Open in Blender.
   - Remove hidden objects.
   - Apply transforms.
   - Set pivot/origin.
   - Simplify geometry.
   - Rename objects and materials.

3. Material pass:
   - Use PBR materials.
   - Remove unsupported procedural material nodes.
   - Bake or simplify where needed.
   - Use sensible texture sizes.

4. Export:
   - GLB for web.
   - Selected objects only.
   - Include only needed animations.

5. Optimize:

```bash
gltf-transform inspect hero-source.glb
gltf-transform optimize hero-source.glb hero-optimized.glb --texture-compress webp
npx gltfjsx public/models/hero-optimized.glb --transform
```

6. Integrate:
   - Use Drei `useGLTF`.
   - Preload above-fold models.
   - Lazy-load below-fold scenes.

7. Verify:
   - Model is visible.
   - Scale works on mobile.
   - Materials look correct.
   - Animation loops are smooth.
   - No console loader errors.

## Texture and HDRI Pipeline

Use for realistic materials and environment lighting.

1. Source:
   - Poly Haven for CC0 HDRIs and textures.
   - User brand assets for custom materials.
   - Generated texture images only when they tile or map correctly.

2. Choose resolution:
   - 1K for most web materials.
   - 2K for close hero product surfaces.
   - 4K only when inspection genuinely needs it.

3. Prepare:
   - Convert to supported compressed formats when possible.
   - Check tiling seams.
   - Use normal, roughness, metalness maps only when visible.

4. Integrate:

```tsx
<Environment files="/hdr/studio-small.hdr" />
```

or apply maps manually:

```tsx
<meshStandardMaterial map={colorMap} normalMap={normalMap} roughnessMap={roughnessMap} />
```

5. Verify:
   - Reflections support the brand.
   - Text remains readable.
   - Texture size does not dominate bundle.

## Spline Pipeline

Use when visual 3D scene design should move fast.

1. Create scene:
   - Define object hierarchy.
   - Use named objects for interactions.
   - Add camera and simple interactions.

2. Export:
   - React, Next.js, Vanilla JS, or embed depending on the app.

3. Integrate:
   - Lazy-load the Spline component.
   - Constrain size.
   - Add fallback background.
   - Keep text and CTAs in HTML.

4. Verify:
   - Load time.
   - Mobile crop.
   - Pointer events.
   - Reduced-motion fallback.

## Character Animation Pipeline

Use only when a character improves the story.

1. Source character:
   - User-created, purchased, generated, or Mixamo-ready.

2. Animate:
   - Use Mixamo for quick humanoid animation.
   - Download FBX.

3. Convert:
   - Import into Blender.
   - Retarget or clean animation.
   - Export GLB.

4. Optimize:
   - Keep only needed clips.
   - Compress animation.
   - Reduce mesh/texture weight.

5. Integrate:
   - Use Drei `useAnimations`.
   - Trigger animations on scroll or interaction.

6. Verify:
   - Skeleton scale.
   - Loop quality.
   - Mobile performance.

## Product UI Pipeline

Use when the website sells software and needs believable product proof.

1. Define feature moments:
   - Dashboard overview.
   - Workflow automation.
   - Collaboration.
   - Analytics.

2. Create UI:
   - Use real app screenshots if user provides them.
   - Otherwise build HTML/CSS mock UI in the site.
   - Avoid fake tiny text that cannot be read.

3. Convert to assets if needed:
   - Screenshot to WebP for 3D planes.
   - Keep source HTML for responsive sections.

4. Integrate:
   - Use CSS 3D transforms for light depth.
   - Use R3F planes only when the UI needs to live inside a 3D scene.

5. Verify:
   - Product proof is credible.
   - UI text does not become unreadable.

## File Naming and Folders

Recommended:

```text
public/
  assets/
    images/
      hero-command-core.webp
      hero-command-core-poster.webp
    videos/
      hero-loop.mp4
      hero-loop.webm
    models/
      hero-core.glb
      product-configurator.glb
    hdr/
      studio-small.hdr
    textures/
      brushed-metal/
```

Naming rules:

- Use descriptive lowercase names.
- Include role, not random generation ids.
- Keep source files outside production public folder when large.
- Track license and attribution notes.

## Asset Manifest

Every serious build should maintain a manifest:

```md
| Asset | Role | Source | License | Prompt/URL | Optimization | Integration | Fallback |
| --- | --- | --- | --- | --- | --- | --- | --- |
| hero-core.glb | Hero model | Blender/generated | owned | prompt... | glTF-Transform optimize | R3F HeroScene | poster image |
| studio-small.hdr | Lighting | Poly Haven | CC0 | URL | 1K HDR | Drei Environment | ambient lights |
| hero-loop.mp4 | Hero mood | Puter.js txt2vid | generated | prompt... | compressed MP4 | video background | poster |
```

Use the manifest to avoid losing track of source, rights, and performance weight.

Extended manifest fields for production:

```md
| Field | Purpose |
| --- | --- |
| provider | OpenAI, Puter, Spline, Meshy, Sketchfab, Poly Haven, user, etc. |
| prompt | Generation prompt or "not generated" |
| seed/settings | Optional reproducibility details |
| source_url | Original URL or local source path |
| terms_checked_at | Date rights were checked |
| creator | User, provider, marketplace creator, or team member |
| original_file | Unoptimized source file |
| optimized_file | Final production path |
| allowed_use | Internal prototype, commercial, editorial, public web, etc. |
| expiry_risk | Whether provider URL may expire |
| fallback | Static image, HTML fallback, simplified scene |
```

## Rights And API Key Rules

Puter.js exception:
- Puter.js is designed for browser-side user-facing workflows for supported AI/storage/auth capabilities.
- It does not require app developers to expose their own paid AI API key for those supported workflows.

Server-only provider keys:
- OpenAI, Runway, Luma, Kling, Meshy, Tripo, Hyper3D/Rodin, Replicate, fal, ElevenLabs, Noun Project, Sketchfab private tokens, cloud storage write keys, and database service-role keys must stay server-side.

Production storage:
- Do not depend on temporary generation-provider URLs.
- Save selected outputs into the project, Vercel Blob, R2, S3, Supabase Storage, or another durable storage/CDN.
- Record the final storage URL/path in the manifest.

Generated-media rights:
- Track provider terms and intended use.
- Avoid generating or shipping recognizable third-party IP, logos, people, or live-site assets unless the user owns rights.
- Keep essential text in HTML even if a generator can produce typography.
