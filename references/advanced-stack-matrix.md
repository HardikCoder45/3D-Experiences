# Advanced Stack Matrix

Use this reference when choosing tools for a premium 3D/WebGL/AI-asset website. Current API details change quickly, so verify official docs before claiming "latest" behavior or using provider-specific options.

## Default 2026 Stack

For a new coded premium website, start here unless the existing repo points elsewhere:

```text
Next.js or Vite React
  + TypeScript
  + Tailwind or existing design system
  + React Three Fiber
  + Drei
  + optimized GLB/KTX2/WebP/AVIF assets
  + GSAP ScrollTrigger for scroll choreography
  + Motion for DOM microinteractions
  + Lenis only when smooth scrolling is required and safe
  + Zustand/Jotai/Valtio for small shared state
  + Radix/shadcn-style primitives for accessible controls
  + Playwright/Browser for QA
```

This stack is popular because it lets ordinary DOM, accessible UI, and 3D canvas islands coexist cleanly.

## Engine Choice

| Need | Choose | Why | Watch out |
| --- | --- | --- | --- |
| React/Next site with 3D hero | React Three Fiber | Best React integration for Three.js | Avoid React state for per-frame animation |
| Deep shader/custom renderer | Three.js directly | Maximum control | You own lifecycle, resize, disposal |
| Designer-authored scene fast | Spline | Visual authoring and quick export | Weight, fallback, token/privacy limits |
| Vue/Nuxt 3D | TresJS | Vue-friendly Three abstraction | Smaller ecosystem than R3F |
| WebGPU-first or engine features | Babylon.js or Three.js WebGPU | Advanced rendering, XR, engine tooling | Browser/device support and docs change quickly |
| Game-like physics world | R3F plus Rapier, or Babylon | Physics and scene systems | Accessibility and mobile budgets |
| Editorial shader gallery | Three.js/R3F custom shader | DOM-to-WebGL image sync | Texture memory and fallback |
| Product configurator | R3F/Three plus clean GLB nodes | Control materials, variants, camera | Requires asset discipline |

## Animation Choice

| Need | Use | Notes |
| --- | --- | --- |
| Scroll-scrubbed camera/object/DOM timelines | GSAP ScrollTrigger | Use labels, cleanup, `ScrollTrigger.refresh()` after images/fonts load |
| DOM entrance, hover, layout transitions | Motion | Keep it for UI; do not overuse for heavy canvas animation |
| Timeline editing and art-directable motion | Theatre.js | Good when motion needs a visual editor and exported JSON/state |
| Smooth scroll | Lenis | Integrate with GSAP ticker carefully; avoid if it harms keyboard or mobile behavior |
| State-driven UI transitions in React 19+ | React View Transitions if app supports it | Good for route/shared element transitions, separate from canvas scene |
| Vector character/UI animation | Rive | Interactive state machines; good for small UI/brand objects |
| Lightweight pre-rendered vector animation | Lottie/dotLottie | Good for icons and simple scenes; inspect file weight |

## Three.js

Use for:
- Custom shaders.
- Particles, GPGPU, raymarching, postprocessing.
- Non-React pages.
- When you need exact renderer control.

Production settings:

```ts
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(width, height);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
```

Lifecycle:
- Handle resize.
- Dispose geometries, materials, textures, render targets, and controls.
- Pause or reduce render loops when hidden.
- Add WebGL unsupported fallback.

WebGPU/TSL:
- Consider only when the target effect truly benefits from WebGPU or node-based shader workflows.
- Provide WebGL or static fallback because browser/device support varies.

## React Three Fiber

Use for:
- React/Next product pages.
- Componentized 3D.
- Shared state between DOM and scene.

Performance defaults:

```tsx
<Canvas dpr={[1, 1.75]} frameloop="demand" camera={{ position: [0, 1.2, 6], fov: 35 }}>
  <Scene />
</Canvas>
```

Use `frameloop="demand"` for mostly static scenes, configurators, and scenes driven by user interaction. Use continuous frame loop only when ambient animation or video-synced motion needs it.

Patterns:
- Use refs and `useFrame` for per-frame mutations.
- Memoize expensive geometry/material creation.
- Preload above-fold GLB assets with `useGLTF.preload()`.
- Use instances for repeated meshes.
- Keep HTML copy outside `<Canvas>`.
- Split the canvas island from server-renderable sections in Next.js.

## Drei

Use:
- `useGLTF` for GLB loading.
- `Environment` for HDRI/studio lighting.
- `ContactShadows` for product grounding.
- `Float` for subtle object drift.
- `ScrollControls` or `useScroll` when you want R3F-native scroll mapping.
- `Html` only for labels/tooltips inside the scene, not main content.

Avoid:
- Helper stacking before understanding base scene cost.
- `Html` overlays for critical copy.

## GSAP ScrollTrigger

Use for:
- Pinned narrative hero sections.
- Camera pushes.
- Object reveals.
- DOM text sequencing.
- Crossfades between media layers.

Rules:
- Create one timeline per narrative segment.
- Use named labels.
- Store all animated refs in a scene controller, not random components.
- Kill timelines and triggers on unmount.
- Disable heavy pinned sections on small screens if they hurt usability.
- Call refresh after late-loading assets.

Pattern:

```ts
const ctx = gsap.context(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root.current,
      start: "top top",
      end: "+=2400",
      scrub: 0.8,
      pin: true,
    },
  });

  tl.addLabel("assemble")
    .to(camera.position, { z: 3.2, y: 0.8 }, "assemble")
    .to(core.rotation, { y: Math.PI * 0.8 }, "assemble")
    .to(".copy-problem", { autoAlpha: 0 }, "assemble")
    .to(".copy-solution", { autoAlpha: 1 }, "assemble+=0.15");
}, root);

return () => ctx.revert();
```

## Spline

Use when:
- A visual 3D editor is more valuable than full shader/code control.
- The user wants AntiGravity/Spline-style fast builds.
- The scene has simple hover/click state, product object, abstract hero, or portfolio world.

Workflow:
- Create or import scene.
- Name objects and interactions.
- Optimize in Spline's available performance tools.
- Export React/Next code or embed viewer.
- Lazy-load.
- Add static poster fallback.
- Keep SEO/copy/navigation/forms in DOM.

Avoid:
- Putting the whole website inside Spline.
- Shipping no fallback for slow connections.
- Exposing private Spline API tokens client-side.

## Theatre.js

Use when:
- Motion direction needs an editor.
- Camera choreography changes often.
- Non-engineers need to tune timing.

Workflow:
- Wire scene object properties to Theatre sheets.
- Record/tune motion in Studio.
- Export state.
- Commit state JSON.
- Disable Studio in production.

Good for:
- Product reveal timelines.
- Filmic portfolio sequences.
- Complex multi-object camera paths.

## Lenis

Use when:
- The design truly depends on smooth scroll inertia.
- ScrollTrigger needs smooth feeling.
- Keyboard, anchor links, and mobile remain usable.

Rules:
- Respect reduced motion.
- Test keyboard and touch.
- Avoid nested scroll containers.
- Integrate with GSAP ticker rather than creating conflicting loops.

## Rive, Lottie, dotLottie

Use Rive for:
- Small interactive state-machine animations.
- Brand mascots or UI illustrations.
- Button/empty-state microinteractions.

Use Lottie/dotLottie for:
- Pre-rendered vector animation.
- Icons, loaders, non-critical section accents.

Avoid:
- Massive Lottie JSON files for hero scenes.
- Essential instructions only in animation.

## Postprocessing

Use:
- `react-postprocessing` or Three.js postprocessing passes.

Effects that can work:
- Bloom for emissive accents.
- Vignette for cinematic focus.
- Depth of field only when it helps object scale.
- Chromatic aberration very sparingly.
- SSAO/SSGI only with profiling.

Rules:
- Build base scene first.
- Add one effect at a time.
- Disable expensive effects on mobile/low-power/reduced motion.
- Keep text outside affected canvas layers.

## Physics

Use:
- `@react-three/rapier` for R3F physics.
- Cannon/Ammo alternatives only when the project already uses them.

Use when:
- Physics is the interaction concept: draggable objects, soft explorable world, product parts, playful portfolio.

Avoid:
- Physics for simple floating decoration.
- Unbounded bodies or many colliders without profiling.

## State And Controls

Use:
- Zustand for compact app/scene state.
- Jotai for atomized local state.
- Valtio when proxy state maps naturally to scene objects.
- Leva for development-only scene tuning controls.
- Radix or shadcn-style primitives for accessible tabs, dialogs, menus, toggles, sliders, and segmented controls.

Rules:
- Do not store per-frame values in React state.
- Keep high-frequency values in refs or animation library internals.
- Put UI controls in DOM.
- Make controls keyboard accessible.

## Stack Recipes

### AI SaaS Product Launch

```text
Next.js + Tailwind + R3F + Drei + GSAP ScrollTrigger + Motion + real HTML product UI + Vercel
```

Add:
- Supabase only if forms/auth/saved projects exist.
- Puter.js if the site itself generates assets in-browser.
- Server-side image/video provider if production media generation is required.

### Award-Style Editorial Gallery

```text
Vite/Next + R3F or Three.js + custom shader material + GSAP + Lenis optional + AVIF/WebP image pipeline
```

Add:
- Semantic image list fallback.
- Reduced-motion non-shader version.

### Product Configurator

```text
Next/Vite + R3F + Drei + Zustand + GLB with named parts + Poly Haven HDRI + glTF-Transform
```

Add:
- Server validation for price/inventory if commerce matters.
- Shareable URL state.
- Screenshot/export if sales flow needs it.

### Spline-First 3D Landing Page

```text
Next.js + Spline React + Tailwind + Motion + static poster fallback + Vercel
```

Add:
- R3F only if Spline cannot handle the needed interaction/performance.

### WebGPU Experimental Site

```text
Three.js WebGPU or Babylon.js + progressive fallback + static poster + feature detection
```

Use only when:
- The visual idea benefits from WebGPU.
- The user accepts compatibility tradeoffs.

