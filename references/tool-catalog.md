# Tool Catalog

## Table of Contents

- How to choose tools
- Core web stack
- 3D and WebGL tools
- Motion tools
- Asset generation tools
- Asset sourcing tools
- Asset optimization tools
- QA and deployment tools
- Tool selection recipes
- MCP and integration triggers

## How to Choose Tools

Start from the job, not from the library.

Use this decision path:

1. Need a normal website with one premium 3D hero:
   - Use React or Next.js, Tailwind or existing design system, React Three Fiber, Drei, GSAP or Motion.

2. Need fully custom shaders, particles, fluid effects, raymarching, or a non-React canvas:
   - Use Three.js directly, then integrate with the site's framework.

3. Need fast designer-authored 3D with simple interactions:
   - Use Spline and export to React/Next.js, then lazy-load it.

4. Need real product, character, or environment models:
   - Source from user files, Sketchfab, Poly Haven, Blender, or a generated 3D service; optimize before using.

5. Need original images or video loops inside the generated site:
   - Use Puter.js when the website itself should generate assets in browser, or use the session's image/video generation tools when creating assets during development.

6. Need shipping confidence:
   - Use browser screenshots, console checks, build output, performance budgets, and reduced-motion tests.

## Core Web Stack

### React

What it does:
- Builds componentized UI and stateful interactions.
- Works well with React Three Fiber because 3D scene objects become React components.

Use when:
- Building a polished interactive landing page or app surface.
- The repo already uses React, Next.js, Remix, Vite, or similar.

How to use:
- Keep content sections in ordinary React components.
- Keep 3D scene components in a separate `components/three/` folder.
- Share only small state between DOM and 3D, such as active section, selected variant, or scroll progress.

Example:

```tsx
export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <HeroScene />
      <div className="relative z-10 max-w-5xl px-6 pt-32">
        <h1>Spatial analytics for real-time teams</h1>
        <p>See live systems as a navigable 3D operations map.</p>
        <a href="#demo">Explore the demo</a>
      </div>
    </section>
  );
}
```

Common mistakes:
- Putting page copy inside WebGL textures.
- Passing large mutable scene objects through React state.
- Re-rendering the whole canvas on every scroll tick.

### Next.js

What it does:
- Provides routing, SSR/SSG, image optimization, metadata, API routes, and deployment-friendly structure.

Use when:
- The site needs SEO, multiple pages, blog/docs, product routing, or Vercel deployment.

How to use with 3D:
- Make 3D components client components.
- Dynamically import heavy 3D islands when they are below the fold.
- Keep metadata, copy, and layout server-renderable.

Example:

```tsx
"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});
```

Common mistakes:
- Importing Three.js-only code into server components.
- Blocking first paint on a GLB model.
- Forgetting poster/fallback content when dynamic import loads.

### Tailwind CSS

What it does:
- Provides fast utility-first styling.

Use when:
- The project already uses Tailwind, or speed matters more than a custom CSS architecture.

How to use:
- Define layout and typography tokens with utilities.
- Use CSS variables for brand colors and material accents.
- Avoid overusing blur, gradients, and glass effects.

Example:

```tsx
<section className="relative min-h-screen bg-[#f3f5fb] text-black">
  <div className="mx-auto grid min-h-screen max-w-7xl place-items-center px-6">
    ...
  </div>
</section>
```

## 3D and WebGL Tools

### Three.js

What it does:
- Low-level JavaScript 3D engine for scenes, cameras, lights, materials, shaders, renderers, loaders, and postprocessing.

Use when:
- You need maximum control.
- You need custom shaders, GPGPU particles, unusual render passes, or non-React integration.

How to use:
- Create a `Scene`, `PerspectiveCamera`, `WebGLRenderer`, lights, meshes, and an animation loop.
- Load GLB files with `GLTFLoader`.
- Use `WebGLRenderer` settings intentionally: alpha, antialias, tone mapping, pixel ratio, output color space.

Example flow:

```js
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
camera.position.set(0, 1.2, 6);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(width, height);

const light = new THREE.DirectionalLight("#ffffff", 3);
light.position.set(3, 4, 2);
scene.add(light);
```

Common mistakes:
- Forgetting resize handling.
- Rendering at uncapped device pixel ratio.
- Not disposing geometries, materials, and textures.
- Adding postprocessing before the base render is correct.

### React Three Fiber

What it does:
- Lets React render Three.js scenes declaratively.

Use when:
- The website is React/Next.js and 3D should be composed with components.
- You want scene state to coordinate with UI state.

How to use:
- Wrap scene with `<Canvas>`.
- Create components for model, lights, camera rig, particles, and effects.
- Use `useFrame` only for per-frame work that truly needs it.
- Use refs for camera/model mutations.

Example:

```tsx
<Canvas camera={{ position: [0, 0, 6], fov: 35 }} dpr={[1, 1.75]}>
  <ambientLight intensity={0.5} />
  <directionalLight position={[3, 4, 2]} intensity={3} />
  <HeroModel />
</Canvas>
```

Common mistakes:
- Creating `new THREE.*` objects inside render without memoization.
- Using React state for high-frequency animation values.
- Leaving a full-speed render loop for static scenes.

### Drei

What it does:
- Helper library for React Three Fiber.

Use when:
- You need `useGLTF`, `Environment`, `Float`, `ScrollControls`, `Html`, camera controls, shadows, or staging helpers.

How to use:

```tsx
import { Environment, Float, useGLTF } from "@react-three/drei";

function HeroModel() {
  const { scene } = useGLTF("/models/hero-core.glb");
  return (
    <Float speed={1.1} rotationIntensity={0.2} floatIntensity={0.35}>
      <primitive object={scene} />
    </Float>
  );
}
```

Common mistakes:
- Using `Html` for main content instead of real DOM sections.
- Adding many helpers without checking bundle and runtime cost.
- Forgetting to preload critical GLB assets.

### Spline

What it does:
- Visual 3D design tool that can export scenes to web embeds or React/Next.js code.

Use when:
- A designer-friendly scene is needed quickly.
- The scene has simple hover/click interactions and does not need deep shader control.

How to use:
- Create or generate a scene in Spline.
- Export as React or Next.js code.
- Place the Spline component in a fixed-size container.
- Lazy-load it and keep HTML copy outside it.

Example:

```tsx
import Spline from "@splinetool/react-spline";

export function SplineHero() {
  return (
    <div className="absolute inset-0">
      <Spline scene="https://prod.spline.design/example/scene.splinecode" />
    </div>
  );
}
```

Common mistakes:
- Letting Spline own the whole page.
- No static fallback if the scene is slow.
- Embedding essential text inside the Spline scene.

### Blender

What it does:
- Full 3D creation tool for modeling, materials, lighting, UVs, animation, rendering, conversion, and GLB export.

Use when:
- You need to clean, combine, decimate, rig, animate, or export models.
- Generated or downloaded assets need professional cleanup.

How to use for web assets:
- Import FBX/OBJ/GLB.
- Set real scale and origin.
- Remove hidden geometry and unused materials.
- Decimate or remesh carefully.
- Bake or simplify materials.
- Export GLB with selected objects only.

Common mistakes:
- Exporting huge hidden collections.
- Leaving texture paths broken.
- Using procedural materials that do not export as expected.
- Forgetting to apply transforms before export.

## Motion Tools

### GSAP

What it does:
- High-control animation engine for DOM, SVG, and JavaScript objects.

Use when:
- You need detailed timelines, scroll-scrubbed motion, pinned scenes, sequencing, or camera choreography.

How to use:
- Animate DOM elements and Three.js object properties.
- Use labels for narrative beats.
- Clean up timelines on unmount.

Example:

```ts
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: container,
    start: "top top",
    end: "+=2400",
    scrub: 0.8,
    pin: true,
  },
});

tl.to(camera.position, { z: 3.4, y: 0.6 }, "intro");
tl.to(model.rotation, { y: Math.PI * 0.7 }, "intro");
```

Common mistakes:
- Scroll hijacking every section.
- Pinning too much content on mobile.
- Not killing ScrollTrigger instances when React unmounts.

### Motion or Framer Motion

What it does:
- React-friendly DOM motion and layout transitions.

Use when:
- You need UI reveals, tabs, shared layout animations, modals, and subtle interactions.

How to use:
- Use it for DOM elements, not heavy 3D animation.
- Coordinate with 3D through small shared state.

## Asset Generation Tools

### Puter.js

What it does:
- Browser-side SDK for AI, cloud storage, auth, hosting, and other user-facing capabilities.

Use when:
- The generated website itself should generate images/video/text in the browser.
- You want a no-backend asset workbench, prompt assistant, or user-owned generated assets.

How to use:
- Load `https://js.puter.com/v2/`.
- Use `puter.ai.chat()` for prompt refinement and analysis.
- Use `puter.ai.txt2img()` for image generation.
- Use `puter.ai.txt2vid()` for video generation where available.
- Use `puter.fs.write()`, `puter.fs.upload()`, and `puter.fs.getReadURL()` for asset storage and preview URLs.
- Use `puter.auth.signIn()` only from a user action when explicit sign-in is needed.

Read `puterjs-asset-generation.md` for detailed examples.

### Session Image Generation Tools

What they do:
- Generate bitmap assets during development when the runtime provides an image generation skill or tool.

Use when:
- You need an original hero image, texture, poster, sprite, or product-style visual before coding.

How to use:
- Write a clear art-direction prompt.
- Generate at the size needed for the layout.
- Save assets under the project public/static directory.
- Compress and verify in-browser.

Common mistakes:
- Generating vague aesthetic images with no layout safe area.
- Using text inside images instead of HTML.
- Skipping compression.

### ChatGPT Images and OpenAI Image API

What they do:
- Generate and edit high-quality images from text and image inputs, depending on the available product/API surface.

Use when:
- You need professional hero renders, product-style visuals, concept frames, UI-adjacent imagery, or editable image variants.

How to use:
- Write a production prompt with subject, composition, material, lighting, safe area, and constraints.
- Generate several variants.
- Choose the one with the clearest product relevance, not only the prettiest mood.
- Export to project assets.
- Compress and crop for desktop and mobile.

Best for:
- Website hero renders.
- Product mockups.
- Storyboard frames for video tools.
- Poster images for generated video loops.

Common mistakes:
- Relying on generated text inside the image.
- Not preserving enough negative space for HTML.
- Shipping the raw generated file without resizing.

### Midjourney

What it does:
- Creates highly stylized images from prompts and can use image prompts/references to influence composition, color, and style.

Use when:
- You want art direction exploration, cinematic moodboards, highly stylized hero concepts, or strong aesthetic variants.

How to use:
- Start with a clear subject and medium.
- Add camera, lighting, material, style, and composition.
- Use image prompts for visual direction when allowed.
- Export selected images, then optimize before the website uses them.

Best for:
- Moodboards.
- Art direction exploration.
- Hero concept frames.
- Abstract but specific brand worlds.

Common mistakes:
- Letting the Midjourney aesthetic overpower product clarity.
- Using public/community references without rights review.
- Forgetting that final web copy should remain HTML.

### Flux

What it does:
- Image generation model family often used through hosted tools, APIs, local workflows, or third-party providers.

Use when:
- You want fast image iteration, local or API-based generation, or a workflow where generated images may be further edited.

How to use:
- Choose the host/runtime first.
- Generate draft images from the asset manifest.
- Upscale or edit only selected candidates.
- Save prompts, model/version, seed/settings when reproducibility matters.

Best for:
- Fast moodboard variants.
- Texture-like source images.
- Hero visual experiments.

Common mistakes:
- Assuming all Flux providers expose the same options.
- Mixing outputs from different providers without tracking settings.

### Ideogram

What it does:
- Generates images and is especially useful when the design intentionally needs clean text or poster-style typography inside the composition.

Use when:
- The asset is a poster, badge, graphic, campaign visual, or typographic composition.

How to use:
- Keep the text short.
- State exact words and layout.
- Use only when text belongs inside the image; otherwise keep text in HTML.
- Download/export and optimize.

Best for:
- Posters.
- Campaign graphics.
- Decorative typographic images.

Common mistakes:
- Using generated typography for essential UI labels or CTAs.
- Not checking spelling carefully.

### AI Video Tools

Examples:
- Runway, Luma, Kling, Veo, or Puter.js video generation when available.

Use when:
- A cinematic loop is more persuasive than a static render.

How to use:
- Generate short loops.
- Keep a safe area for HTML text.
- Export MP4/WebM with a poster image.
- Mute autoplaying background video.

Common mistakes:
- Long hero videos that block load.
- Busy motion behind text.
- No poster fallback.

### Runway

What it does:
- Generates and edits video, including image-to-video workflows where a reference frame guides motion.

Use when:
- You have a strong still frame and need controlled camera movement or a short cinematic loop.

How to use:
- Generate or choose a first frame.
- Prompt camera movement, subject motion, atmosphere, and loop behavior.
- Export a short clip.
- Compress and create a poster.

Best for:
- Hero background loops.
- Product reveal clips.
- Section transition videos.

Common mistakes:
- Asking for too many simultaneous motions.
- Skipping a stable first frame.

### Luma Dream Machine

What it does:
- Generates images and videos through web/API workflows, including text-to-video and image-to-video depending on available product/API capabilities.

Use when:
- You want physically expressive motion, cinematic movement, or API-driven video generation.

How to use:
- Start with a storyboard frame or clean prompt.
- Keep duration short.
- Specify camera and subject motion.
- Export and compress.

Best for:
- Cinematic product mood loops.
- Atmospheric hero videos.
- Concept visualization.

Common mistakes:
- Treating generated video as production-ready without compression and crop testing.

### Kling

What it does:
- Generates AI video and image assets through web/API workflows.

Use when:
- You need an alternate video generator for text-to-video or image-to-video experiments.

How to use:
- Provide a clear prompt or input image.
- Define motion, camera, duration, and negative constraints.
- Export, compress, and verify.

Best for:
- Comparing video direction variants.
- Motion tests for generated still frames.

Common mistakes:
- Changing generator mid-project without matching color, camera, and style.

### Veo

What it does:
- Google's video generation family, available through supported products/APIs and also surfaced as an option in some Puter.js `txt2vid()` provider settings.

Use when:
- The target environment supports it and the concept needs high-quality text-to-video or image-to-video clips.

How to use:
- Prompt like a shot list: subject, scene, camera, motion, lighting, duration, safe area.
- Generate short clips.
- Keep the best result as source material.
- Compress for the website.

Best for:
- Premium hero loops.
- Storytelling clips.
- Product atmosphere.

Common mistakes:
- Building a page that depends on a specific provider option without fallback.

### AI 3D Tools

Examples:
- Spline AI, Hunyuan3D, Hyper3D, Meshy, Tripo, Luma captures, or Blender-assisted generation.

Use when:
- You need a custom hero object faster than manual modeling.

How to use:
- Generate a simple object with strong silhouette.
- Import to Blender for cleanup.
- Export GLB.
- Optimize with glTF-Transform.
- Test in the site.

Common mistakes:
- Accepting messy topology directly.
- Keeping generated textures at huge sizes.
- Using models whose silhouette is unreadable on mobile.

### Meshy, Tripo, Hunyuan3D, and Hyper3D/Rodin

What they do:
- Generate draft 3D models from text prompts, images, or both, depending on provider and mode.

Use when:
- You need an original hero object or concept model quickly.
- The model does not need exact manufacturing accuracy.
- The asset can pass through Blender cleanup before shipping.

How to use:
- Prompt for one object with a clear silhouette.
- Avoid thin, tangled, or high-frequency forms.
- Export GLB/FBX/OBJ as supported.
- Clean in Blender.
- Optimize with glTF-Transform.

Common mistakes:
- Treating generated topology as production topology.
- Asking for complete environments when a single object would read better.
- Forgetting to preserve named parts needed by interactions.

### Spline AI

What it does:
- Speeds up visual scene creation inside Spline.

Use when:
- The site needs a fast interactive 3D hero, abstract object, product-style scene, or portfolio world.

How to use:
- Generate draft scene.
- Manually art-direct hierarchy, materials, camera, states, and interactions.
- Export or embed.
- Add fallback and lazy loading.

Common mistakes:
- Accepting the generated scene without hierarchy cleanup.
- Embedding essential text inside the 3D scene.

### Google Whisk-Style Reference Frame Workflows

What this category does:
- Uses subject/style/scene references to create new images or frames.

Use when:
- A reference screenshot is helpful for composition but cannot be copied.
- You need start/end frames for image-to-video tools.

How to use:
- Provide reference only for composition or style grammar.
- Generate an original subject, palette, and brand world.
- Avoid logos, copied layout, proprietary objects, and exact color matches.

### ElevenLabs and Audio Tools

What they do:
- Generate voice, sound effects, or audio assets depending on provider.

Use when:
- Sound is optional, user-controlled, and adds value.

Rules:
- Do not autoplay audible sound.
- Keep captions/text alternatives for spoken content.
- Store generated audio in durable project storage.

## Asset Sourcing Tools

### Poly Haven

What it does:
- Provides CC0 HDRIs, textures, and models.

Use when:
- You need lighting environments, PBR textures, or simple model assets without licensing friction.

How to use:
- Pick HDRI for environment lighting.
- Pick texture set for material realism.
- Download reasonable resolution first, usually 1K or 2K.
- Apply to Three.js/R3F materials or Blender assets.

Common mistakes:
- Using 8K textures for web heroes.
- Choosing HDRIs that fight the brand lighting.

### Sketchfab

What it does:
- Marketplace and library for downloadable 3D models with varied licenses.

Use when:
- You need a specific model type and license permits the use.

How to use:
- Filter for downloadable models.
- Confirm license and attribution requirements.
- Download glTF/GLB when available.
- Run optimization and inspect materials before use.

Common mistakes:
- Ignoring license restrictions.
- Shipping huge downloaded models without cleanup.

### Mixamo

What it does:
- Character rigging and animation library, usually FBX based.

Use when:
- You need animated humanoid characters.

How to use:
- Upload or choose a character.
- Apply animation.
- Download FBX.
- Import to Blender.
- Convert/export GLB.
- Retarget or compress animation if needed.

Common mistakes:
- Exporting all animation takes.
- Not checking skeleton scale.
- Using character animation when it does not serve the product story.

## Asset Optimization Tools

### glTF-Transform

What it does:
- CLI and library for optimizing glTF/GLB files.

Use when:
- Any GLB enters the website.

How to use:

```bash
gltf-transform inspect input.glb
gltf-transform optimize input.glb output.glb --texture-compress webp
gltf-transform resize output.glb output-1k.glb --width 1024 --height 1024
```

Common mistakes:
- Optimizing without inspecting before and after.
- Compressing textures too aggressively for product closeups.

### gltfjsx

What it does:
- Converts GLTF/GLB files into React Three Fiber components.

Use when:
- A model will be a stable reusable R3F component.

How to use:

```bash
npx gltfjsx public/models/hero-core.glb --transform
```

Then move the generated component into `components/three/`.

Common mistakes:
- Treating generated code as perfect final code.
- Leaving unreadable material/node names.

### FFmpeg or Video Compressor

What it does:
- Compresses, trims, crops, and converts video assets.

Use when:
- Any generated video enters a website.

How to use:

```bash
ffmpeg -i hero-loop.mov -t 6 -vf "scale=1920:-2" -an -crf 28 hero-loop.mp4
```

Common mistakes:
- Shipping source-quality video.
- Forgetting poster images.

## QA and Deployment Tools

### Browser and Playwright

What they do:
- Verify real rendering, screenshots, responsiveness, console errors, and interactions.

Use when:
- After any visual, animation, 3D, or responsive change.

How to use:
- Open the local URL.
- Capture desktop and mobile screenshots.
- Check console logs.
- Verify canvas nonblank pixels.
- Click CTAs and controls.

### Lighthouse

What it does:
- Audits performance, accessibility, best practices, and SEO.

Use when:
- Preparing a production handoff.

How to use:
- Run in Chrome DevTools or CLI.
- Treat results as signals, then inspect actual causes.

### Vercel

What it does:
- Deploys Next.js and frontend apps with preview URLs.

Use when:
- The user asks to deploy or needs a shareable preview.

How to use:
- Confirm env vars and build command.
- Run local build first.
- Deploy preview.
- Verify deployed URL, not just local.

### TestSprite or Autonomous QA Agents

What they do:
- Explore flows, generate test cases, and report issues, depending on connected service.

Use when:
- The app has stable user flows such as onboarding, lead capture, configurator purchase path, or asset-generation workflow.

How to use:
- Define the target URL, expected flows, and test credentials if needed.
- Run after deterministic smoke tests exist.
- Treat reports as leads, then verify in Browser or Playwright.

Common mistakes:
- Running autonomous QA before the UI is stable.
- Giving broad credentials instead of scoped test accounts.

## MCP and Integration Triggers

Read `mcp-and-integrations.md` before asking the user to connect tools.

Quick triggers:

- Browser or Playwright: after major frontend changes, visual QA, console/network checks, mobile screenshots.
- Figma MCP: when a real Figma file is source of truth.
- Spline: when the user has a Spline scene or wants designer-authored 3D.
- Blender: when a model needs cleanup, export, scale/pivot correction, or render inspection.
- GitHub: when PRs, CI, repo history, or deployment source matter.
- Vercel: when preview/prod deployment, logs, env vars, or web analytics matter.
- Supabase: when forms, auth, storage, generated asset persistence, realtime, or database schema matters.
- Storage/CDN: when video/model/image outputs are too large or temporary provider URLs are unsafe.
- Paid AI media APIs: only after asset manifest, budget, provider, and secret-storage path are clear.

## Tool Selection Recipes

### Premium SaaS Hero

- Next.js
- Tailwind
- R3F
- Drei `useGLTF`, `Environment`, `Float`
- GSAP ScrollTrigger
- Puter.js for generated asset workbench if user wants in-app generation
- glTF-Transform
- Browser screenshots

### Product Configurator

- Next.js or Vite React
- R3F
- Drei `useGLTF`
- Zustand for variant state
- Blender for model cleanup
- Poly Haven HDRI
- glTF-Transform
- Browser mobile QA

### Portfolio World

- Vite React or Next.js
- R3F or plain Three.js
- Physics library only if needed
- Blender for world composition
- GSAP for section transitions
- HTML fallback project list

### AI Asset Generator Website

- React/Next.js
- Puter.js SDK
- Prompt form
- `puter.ai.chat()` prompt improver
- `puter.ai.txt2img()` image generation
- `puter.ai.txt2vid()` video generation when available
- `puter.fs.write()` or upload flow
- Generated asset gallery
- Export/download/read URL controls
