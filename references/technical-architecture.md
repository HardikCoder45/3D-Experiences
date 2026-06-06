# Technical Architecture

## Table of Contents

- Stack selection
- Production file contracts
- Page architecture
- React Three Fiber scene shell
- Scroll and camera choreography
- Asset loading
- Spline integration
- Shaders and postprocessing
- Interaction and state
- Common pitfalls

## Stack Selection

Use the existing repository stack unless there is a strong reason to change it.

For new builds:

- Next.js: production sites, SEO, routing, content, Vercel deploys.
- Vite + React: fast single-page experiential landing pages.
- React Three Fiber: React component model for Three.js scenes.
- Drei: helpers for cameras, controls, GLTF loading, environments, HTML overlays, text, scroll controls.
- GSAP ScrollTrigger: scroll-scrubbed timelines, pinning, snapping, section reveals.
- Framer Motion or Motion: DOM microinteractions and layout transitions.
- Spline: fast 3D scene creation and React/Next.js embeds.
- Plain Three.js: custom render loops, non-React sites, deep shader/postprocessing control.

Read `advanced-stack-matrix.md` when choosing between R3F, plain Three.js, Spline, WebGPU/Babylon, Theatre.js, Lenis, Rive/Lottie, physics, or state libraries.

## Production File Contracts

For complex builds, create explicit contracts before implementation:

```text
lib/assets.manifest.ts       source, rights, optimized path, fallback, budgets
lib/timeline.manifest.ts     scroll ranges, camera/object/DOM beats
lib/quality-profile.ts       desktop/mobile/reduced-motion quality tiers
components/three/            canvas islands, models, shader materials
components/sections/         semantic DOM sections and controls
```

Read `production-quality-gates.md` for the full gate checklist.

## Page Architecture

Prefer this structure:

```text
Page
  HTML sections, copy, CTAs, navigation
  Full-bleed or section-integrated 3D canvas
  Motion controller
  Asset loading boundary
  Static/reduced/mobile fallback
```

Rules:

- Put semantic content in HTML.
- Put visual depth, product models, particles, and shader effects in canvas.
- Keep canvas behind or beside content with explicit z-index and pointer-events strategy.
- Allow pointer events only where the 3D scene is interactive.
- Reserve layout space so canvas loading does not shift text.

## React Three Fiber Scene Shell

Use a client-only canvas in Next.js and a normal component in Vite/React.

Typical shell:

```tsx
<Canvas
  dpr={[1, 1.75]}
  camera={{ position: [0, 0, 6], fov: 35 }}
  gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
>
  <Suspense fallback={null}>
    <Scene />
  </Suspense>
</Canvas>
```

Add only what the concept needs:

- `Environment` for realistic reflections.
- `ContactShadows` for grounded objects.
- `Float` for gentle idle motion.
- `Html` for rare anchored labels, but prefer real DOM for main text.
- `PerformanceMonitor` or adaptive DPR when available and appropriate.

## Scroll and Camera Choreography

Two common approaches:

### GSAP ScrollTrigger

Use when DOM sections drive scene progress.

Pattern:

- Create refs for camera, model groups, and section elements.
- Build a timeline with labels for each section.
- Scrub camera position, target, model rotation, material uniforms, and DOM reveals.
- Clean up timelines on unmount.
- Refresh after images, fonts, or model-dependent layout changes load.

Use `scrub: 0.5` or `scrub: 1` when the motion needs smoothing. Use `pin` only when the story benefits from staying in one visual scene.

### Drei ScrollControls

Use when the whole experience is a scrollable R3F composition.

Pattern:

- Use `ScrollControls pages={...}`.
- Use `useScroll()` inside the scene.
- Drive camera/object state from scroll offset.
- Keep real HTML overlay sections synchronized.

## Asset Loading

Preferred 3D formats:

- GLB for bundled binary assets.
- glTF when separate texture files are useful.
- KTX2/WebP/AVIF textures when supported by the asset pipeline.

Use:

- `GLTFLoader` or Drei `useGLTF` for models.
- `DRACOLoader` for Draco-compressed geometry.
- Meshopt decoder for meshopt-compressed assets.
- `gltfjsx` to convert stable GLB assets into reusable R3F components.
- `glTF-Transform` to resize textures, compress, dedupe, prune, instance, and optimize.

Asset workflow:

1. Test the raw model in an external GLB viewer.
2. Optimize with glTF-Transform.
3. Convert to JSX with gltfjsx if using R3F.
4. Replace generated material names with meaningful names.
5. Preload critical hero assets.
6. Lazy-load below-fold scenes.
7. Store source, license, optimized path, and fallback in the asset manifest.

## Spline Integration

Use Spline when:

- The scene is mostly designed visually.
- Interactions are simple.
- The user values speed over source-level shader control.
- A designer will maintain the scene.

Integration rules:

- Use official Spline export path for React/Next.js.
- Lazy-load the Spline component.
- Set an explicit container size and fallback poster.
- Keep essential text and CTA outside the Spline scene.
- Test load time on mobile.
- Prefer Spline for one or two scenes, not every section.

## Shaders and Postprocessing

Use postprocessing when it supports the concept:

- Bloom for luminous product/data scenes.
- Depth of field for cinematic focus.
- Glitch only for error/security/hacker themes.
- Chromatic aberration sparingly.
- Outline/toon for playful or technical diagrams.
- Custom shader materials for distortion, liquid, reveal, displacement, particles.

Implementation rules:

- Build a working base render first.
- Add one effect at a time.
- Keep effect parameters centralized.
- Provide reduced-quality or disabled postprocessing on low-power devices.
- Verify color management and tone mapping.

## Interaction and State

Use the simplest state model that can coordinate DOM and 3D:

- React state for local hover/click.
- Zustand for shared section, cursor, active product variant, or timeline state.
- URL state only for meaningful routes or shareable product variants.

Interaction patterns:

- Hover: material intensity, rotation, cursor, tooltip, annotation.
- Drag: rotate product or carousel.
- Scroll: camera and section progress.
- Click: focus product part, open details, select variant.
- Keyboard: tab to HTML controls, arrow keys only when the 3D scene is explicitly focused.

## Common Pitfalls

- Canvas renders behind an opaque section.
- Hero model loads but camera points away from it.
- Text overlaps canvas on mobile.
- 3D scene captures all pointer events and blocks links.
- Model is enormous because textures are uncompressed.
- Infinite `useFrame` work continues when the scene is idle.
- Postprocessing makes the whole page blurry.
- Spline scene freezes page load.
- WebGL errors appear only in Safari or mobile browsers.
- Reduced-motion mode still runs the full cinematic timeline.
- Important copy exists only inside a texture or canvas.
