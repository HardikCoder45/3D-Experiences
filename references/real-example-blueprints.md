# Real Example Blueprints

## Table of Contents

- How to use these blueprints
- Blueprint 1: AI SaaS command core
- Blueprint 2: Product configurator
- Blueprint 3: Creative portfolio world
- Blueprint 4: WebGL image gallery
- Blueprint 5: AI asset generator landing page
- More advanced recipes

## How to Use These Blueprints

These are not templates to copy. They are production recipes showing how to think from concept to assets to code.

For each blueprint:

- Replace the brand, copy, and art direction.
- Keep the pipeline logic.
- Choose tools based on the project's stack and asset availability.
- Verify with browser screenshots and performance checks.

## Blueprint 1: AI SaaS Command Core

Use case:
- AI agent platform, observability platform, cybersecurity, automation tool.

Experience concept:
- The product appears as a calm spatial command core. Data streams orbit into a transparent central engine, then resolve into product UI panels as the user scrolls.

First viewport:
- Left: HTML headline and CTA.
- Right: R3F glass command core.
- Background: subtle generated image or video loop.
- Next section hint visible at bottom.

Tool stack:
- Next.js
- Tailwind
- React Three Fiber
- Drei
- GSAP ScrollTrigger
- Puter.js for in-app image/video generation workbench
- glTF-Transform
- Browser QA

Asset manifest:

```md
| Asset | Source | Tool | Notes |
| --- | --- | --- | --- |
| command-core.glb | generated then cleaned | Blender + glTF-Transform | Low-poly glass panels and core |
| hero-poster.webp | generated | Puter.js txt2img | Left safe area, no text |
| hero-loop.mp4 | generated | Puter.js txt2vid or external video tool | 6-second muted loop |
| dashboard-panels.webp | designed or HTML screenshot | Browser screenshot | Product proof |
```

Step-by-step:

1. Create creative brief:

```text
Audience: operations and engineering leaders.
Promise: understand and control AI agent workflows in real time.
Emotion: calm command, precision, trust.
3D role: show complex agent activity becoming understandable.
```

2. Generate image prompt with Puter.js:

```js
const prompt = "Premium AI command core hero render, translucent glass panels orbiting a luminous central engine, left third empty for headline, dark graphite studio, cyan rim light, no text, no logos";
const image = await puter.ai.txt2img(prompt);
document.body.appendChild(image);
```

3. Create or source 3D model:
   - Generate concept object, or build simple panels/rings in Blender.
   - Export GLB.
   - Optimize:

```bash
gltf-transform inspect command-core.glb
gltf-transform optimize command-core.glb command-core.optimized.glb --texture-compress webp
```

4. Build R3F scene:
   - Central core rotates slowly.
   - Data particles orbit.
   - Camera pushes in on scroll.

5. Build GSAP timeline:
   - Hero: idle core.
   - Problem section: red risk shards appear.
   - Solution section: shards isolate, UI panels assemble.
   - Demo section: product screenshot becomes dominant.

6. QA:
   - Verify text readable over video/image.
   - Verify canvas nonblank.
   - Mobile uses static poster plus simplified particles.
   - Reduced motion disables scroll-scrub camera movement.

## Blueprint 2: Product Configurator

Use case:
- Speaker, chair, wearable device, bottle, car detail, hardware startup.

Experience concept:
- The product is inspectable in 3D with material swatches, exploded detail view, and scroll-led feature annotations.

First viewport:
- Product model centered.
- Name, short value prop, price/CTA nearby.
- Color/material swatches as real HTML buttons.

Tool stack:
- Vite React or Next.js
- R3F
- Drei `useGLTF`, `Environment`, `ContactShadows`
- Zustand or React state for variants
- Blender
- Poly Haven HDRI
- glTF-Transform

Asset manifest:

```md
| Asset | Source | Tool | Notes |
| --- | --- | --- | --- |
| product.glb | user/Sketchfab/Blender | Blender | Separate named mesh parts |
| studio.hdr | Poly Haven | HDRI | 1K or 2K |
| material-textures | Poly Haven/user | texture set | Compress |
```

Step-by-step:

1. Get or create model:
   - Prefer user CAD/product files.
   - If using Sketchfab, confirm license.
   - Import to Blender and remove unnecessary geometry.

2. Prepare variants:
   - Give named materials: `body_white`, `body_black`, `accent_chrome`.
   - Expose variant state in React.

3. R3F integration:

```tsx
function ProductModel({ variant }) {
  const { nodes, materials } = useGLTF("/models/product.glb") as any;
  return (
    <group>
      <mesh geometry={nodes.Body.geometry} material={materials[variant.body]} />
      <mesh geometry={nodes.Grill.geometry} material={materials[variant.grill]} />
    </group>
  );
}
```

4. Controls:
   - HTML swatches.
   - Labels and selected state.
   - Keyboard accessible buttons.

5. Feature scroll:
   - Scroll to camera closeups.
   - Show annotations as HTML panels.

6. QA:
   - Check product model under all variants.
   - Check mobile controls fit.
   - Check draw calls and texture sizes.

## Blueprint 3: Creative Portfolio World

Use case:
- Creative developer, 3D artist, studio, game designer.

Experience concept:
- A small interactive studio world where each project is a portal or object. Visitors can explore, but a normal project list is always available.

First viewport:
- Full-bleed 3D room/world.
- Short intro.
- Start/explore button.
- Project list link.

Tool stack:
- Vite React
- R3F or plain Three.js
- Drei
- Optional physics library
- Blender
- GSAP for transitions

Asset manifest:

```md
| Asset | Source | Tool | Notes |
| --- | --- | --- | --- |
| portfolio-world.glb | Blender | manual model | Low-poly world |
| project-posters.webp | generated/designed | Puter.js or design tool | One per project |
| ambient-loop.mp3 | optional | user-owned | Must not be required |
```

Step-by-step:

1. Define movement:
   - Avoid complex controls unless necessary.
   - Use click-to-focus or simple drag orbit for accessibility.

2. Build world:
   - Low-poly desk, portals, screens, objects.
   - Each project object has a visible label in HTML or accessible list.

3. Project data:

```ts
const projects = [
  { id: "atlas", title: "Atlas UI", object: "PortalAtlas", href: "/work/atlas" },
  { id: "luma", title: "Luma Visualizer", object: "ScreenLuma", href: "/work/luma" },
];
```

4. Interaction:
   - Hover object highlights.
   - Click focuses camera and opens HTML project card.
   - Keyboard project list mirrors all objects.

5. QA:
   - Provide skip link.
   - No required sound.
   - Mobile opens normal project grid first if 3D is too heavy.

## Blueprint 4: WebGL Image Gallery

Use case:
- Agency, photographer, fashion campaign, event, music, editorial.

Experience concept:
- Images behave like physical planes in space. Scroll or drag creates depth and shader transitions.

First viewport:
- One large image plane.
- Minimal HTML headline.
- Drag/scroll affordance.

Tool stack:
- React or vanilla Three.js
- R3F
- GSAP
- Custom shader material
- Optimized image set

Asset manifest:

```md
| Asset | Source | Tool | Notes |
| --- | --- | --- | --- |
| gallery images | user/licensed/generated | image tool | AVIF/WebP responsive |
| displacement-map.webp | generated/procedural | image tool | Small grayscale |
```

Step-by-step:

1. Prepare images:
   - Same aspect ratio if possible.
   - Compress aggressively.
   - Create low-quality placeholder.

2. Build WebGL planes:
   - Plane geometry per image.
   - Texture loader.
   - Shader uniform for hover/transition progress.

3. Build interactions:
   - Drag inertia.
   - Hover distortion.
   - Scroll-scrub carousel progress.

4. Keep accessibility:
   - Mirror gallery with semantic image list.
   - Captions in HTML.

5. QA:
   - Test texture load order.
   - Confirm images do not become blurry.
   - Disable heavy shader on reduced motion if needed.

## Blueprint 5: AI Asset Generator Landing Page

Use case:
- A Draftly-style generator where users type a business idea and the site generates assets or a web direction.

Experience concept:
- The page itself is a creative studio. A prompt becomes a live moodboard, hero image, optional video loop, and 3D scene brief.

First viewport:
- Prompt input.
- Style presets.
- Generate button.
- Live preview panel.
- Example chips.

Tool stack:
- Next.js or React
- Puter.js
- Tailwind
- Optional R3F preview scene
- Browser storage or Puter cloud storage

Asset manifest:

```md
| Asset | Source | Tool | Notes |
| --- | --- | --- | --- |
| moodboard images | generated | Puter.js txt2img | Variants |
| hero video | generated | Puter.js txt2vid | Optional |
| creative brief | generated | puter.ai.chat | Saved as JSON |
```

Step-by-step:

1. Prompt intake:

```text
Create a cinematic 3D SaaS website for an AI meeting assistant.
```

2. Generate creative brief:

```js
const brief = await puter.ai.chat(`
Create a concise creative brief and asset manifest for this website:
${userPrompt}
`);
```

3. Generate image variants:

```js
const prompts = [
  "hero render...",
  "feature section image...",
  "poster frame..."
];
const images = await Promise.all(prompts.map((prompt) => puter.ai.txt2img(prompt)));
```

4. Save selected assets:

```js
for (const [index, image] of images.entries()) {
  const blob = await fetch(image.src).then((res) => res.blob());
  await puter.fs.write(`asset-${index}.png`, blob);
}
```

5. Build preview:
   - Show generated image in hero.
   - Use lightweight R3F primitive or Spline placeholder for 3D direction.
   - Let user regenerate before exporting.

6. Export:
   - Save prompt, brief, selected assets, and generated code plan.
   - For production, download assets into project and optimize locally.

7. QA:
   - Generation errors have visible messages.
   - User can continue without sign-in unless storage needs it.
   - Generated assets are not assumed production-ready until optimized.

## More Advanced Recipes

For deeper patterns, read `advanced-blueprints.md`.

Use that file when the request sounds like:
- "Make this agency/portfolio feel award-winning."
- "Build a product site with cinematic 3D and inspection."
- "Create a real product configurator."
- "Make abstract AI/SaaS software understandable."
- "Build a WebGL gallery."
- "Create a microverse/event lobby."
- "Show a making-of/case-study page."

The recipes in this file are starter blueprints. The advanced file covers studio-grade concept systems, hybrid video plus real-time 3D, commerce state, editorial shader galleries, event worlds, and backstage case-study modules.
