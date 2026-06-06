# Build Workflow

## Table of Contents

- Phase 1: Brief
- Phase 2: Research
- Phase 3: Creative direction
- Phase 4: Experience map
- Phase 5: Asset plan
- Phase 6: Technical plan
- Phase 7: Implementation
- Phase 8: QA and delivery

## Phase 1: Brief

Gather or infer:

- Brand or product name
- Industry and target customer
- Primary conversion goal
- Desired emotion
- Product proof points
- Existing assets and brand constraints
- Deadline and performance tolerance
- Whether the user wants code, a concept, prompts, or a complete build

Output a compact creative brief:

```md
Audience:
Promise:
Emotional target:
Primary CTA:
Visual metaphor:
3D role:
Motion role:
Content sections:
Stack:
Risks:
```

## Phase 2: Research

If the user asks for research or current examples, browse before deciding.

Do:
- Inspect 3 to 8 relevant examples.
- Save links in notes or the final response.
- Note reusable patterns, not just names.
- Prefer direct sources and official docs for technical claims.
- Use `youtube-training-notes.md` when tutorial videos or AI-build videos are part of the request.

Do not:
- Build from memory when the user asked for current examples.
- Copy a specific site's look without transformation.
- Treat an awards page as proof the site performs well.
- Claim transcript-level knowledge from a video unless it was actually inspected.

## Phase 3: Creative Direction

Before code, decide:

- Concept sentence
- Visual world
- Hero object
- Typography mood
- Palette and material language
- Motion verbs
- Section sequence
- CTA rhythm
- Mobile fallback

Example concept:

```text
An AI security platform shown as a glass command vault: encrypted data streams enter a rotating core, risks are isolated into floating shards, and the interface resolves into clear action panels as the user scrolls.
```

## Phase 4: Experience Map

Map the page as scenes, not only sections.

```md
Scene 1 - Hero
- User sees:
- 3D object:
- Camera:
- Interaction:
- Copy:
- CTA:

Scene 2 - Problem
- User sees:
- Motion:
- Proof:

Scene 3 - Solution
- User sees:
- 3D transition:
- Product UI:
```

Useful section order:

- Hero
- Trust strip
- Problem
- Product mechanism
- Interactive demo
- Feature proof
- Workflow
- Outcomes
- Testimonials or logos
- Pricing or plan fit
- FAQ
- Final CTA
- Footer

Reorder when storytelling improves.

## Phase 5: Asset Plan

Create an asset table before coding:

```md
| Asset | Purpose | Source | Prompt/brief | Format | Target size | Fallback |
| --- | --- | --- | --- | --- | --- | --- |
| hero-core.glb | Hero object | generated/Spline/Blender | ... | GLB | <= 5 MB compressed | poster image |
| hero-loop.mp4 | Cinematic mood | AI video | ... | MP4/WebM | <= 4 MB | JPG poster |
| dashboard.png | Product proof | user/design | ... | AVIF/WebP | responsive | HTML mock |
```

Asset rules:

- Prefer original generated or user-provided assets.
- Decide whether each asset is user-provided, generated in-session, generated inside the website, sourced/licensed, modeled, or placeholder.
- Use `tool-catalog.md` when deciding which external tool should produce or source each asset.
- Use `mcp-and-integrations.md` before asking for paid provider keys, Figma/Spline/GitHub/Vercel/Supabase access, storage, or other external connections.
- Use `puterjs-asset-generation.md` when images, videos, prompt refinement, storage, or generated asset previews should run in the browser with Puter.js.
- Use `asset-pipelines.md` when converting an asset brief into files, folders, optimization commands, and integration steps.
- Use GLB/glTF for 3D.
- Use WebP/AVIF for images when supported by the project.
- Use short muted loops for background video.
- Use poster images for all videos.
- Use static mobile fallback when the 3D scene is too heavy.

## Phase 6: Technical Plan

Choose the stack:

- Existing repo: follow its framework and design system.
- New simple site: Vite + React + Tailwind + R3F.
- New production site: Next.js + app router + client-only 3D islands + Tailwind or existing UI system.
- Studio-grade 3D: R3F or plain Three.js, Drei, gltfjsx, glTF-Transform, GSAP, postprocessing.
- Fast no-code 3D scene: Spline React or Spline Viewer, lazy-loaded.
- Multi-path or uncertain stack: use `advanced-stack-matrix.md`.

Plan component boundaries:

```text
app/page.tsx or src/App.tsx
components/sections/Hero.tsx
components/sections/FeatureStory.tsx
components/three/HeroScene.tsx
components/three/CameraRig.tsx
components/three/Model.tsx
components/motion/useScrollTimeline.ts
lib/assets.ts
```

## Phase 7: Implementation

Build in this order:

1. Scaffold sections with real copy and stable layout.
2. Add responsive typography, spacing, navigation, CTA, and footer.
3. Add the 3D canvas with a simple primitive first.
4. Add lighting, camera, and materials.
5. Load optimized models or Spline scene.
6. Add scroll/cursor/hover interactions.
7. Add postprocessing only after the base scene works.
8. Add loading and fallback states.
9. Add mobile and reduced-motion variants.
10. Verify with screenshots before polishing.

Implementation guardrails:

- Keep the hero readable while assets load.
- Use Suspense or explicit loading state for models.
- Keep animation values centralized.
- Do not let dynamic text resize containers unexpectedly.
- Avoid canvas-only navigation.
- Keep buttons and links as real semantic elements.

## Phase 8: QA and Delivery

Before final:

- Use `production-quality-gates.md` for complex builds, public launches, or paid client-style work.
- Run lint/build/test commands available in the repo.
- Start the dev server when needed.
- Inspect desktop and mobile viewports.
- Confirm no blank canvas, no black screen, no giant clipped object, no overlapping text.
- Check console for WebGL/model/shader errors.
- Check `prefers-reduced-motion`.
- Check keyboard access and visible focus.
- Check initial load size and model/video sizes.

Delivery summary:

```md
Built:
- ...

Verified:
- ...

Try it:
- http://localhost:...

Known limitations:
- ...
```
