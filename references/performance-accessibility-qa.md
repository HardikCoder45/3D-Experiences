# Performance, Accessibility, and QA

## Table of Contents

- Default budgets
- Asset optimization
- Runtime performance
- Accessibility
- Browser QA
- Canvas blank-screen checks
- Release checklist

## Default Budgets

For public launches, paid client-style builds, or complex 3D/media systems, read `production-quality-gates.md` before relying on this shorter checklist.

Adjust budgets for the project, but start with:

- Hero GLB: <= 5 MB compressed.
- Total critical 3D assets: <= 10 to 15 MB.
- Background video loop: <= 4 MB with poster.
- Hero textures: usually 1K to 2K, rarely 4K.
- Hero scene triangles: <= 200k when possible.
- Hero draw calls: <= 100 when possible.
- Desktop target: 55 to 60 FPS.
- Mobile target: 30 FPS or static fallback.
- Initial load: meaningful text and CTA visible before 3D finishes.

## Asset Optimization

Use these tactics:

- Remove unused nodes, cameras, lights, animations, and materials.
- Resize textures to the smallest acceptable size.
- Use WebP/AVIF for image textures when compatible.
- Use KTX2/Basis for GPU-friendly texture compression when the pipeline supports it.
- Use Draco or Meshopt for geometry compression.
- Merge static meshes where it reduces draw calls.
- Use instancing for repeated objects.
- Bake lighting when real-time shadows are not necessary.
- Prefer simple geometry plus good materials over dense geometry.
- Create poster images for videos and heavy 3D scenes.

Useful tools:

- `gltf-transform optimize input.glb output.glb --texture-compress webp`
- `gltf-transform resize input.glb output.glb --width 1024 --height 1024`
- `gltfjsx model.glb`

## Runtime Performance

Check:

- `renderer.info` for draw calls, triangles, textures, programs.
- Device pixel ratio is capped.
- Shadows are limited or baked.
- Postprocessing is disabled or reduced on weak devices.
- Expensive shader uniforms are not updated unnecessarily.
- Animations stop or use demand rendering when idle.
- Below-fold 3D loads after visible content.
- No layout thrashing from scroll handlers.

React Three Fiber tactics:

- Use `frameloop="demand"` for mostly static scenes.
- Use `invalidate()` when external controls mutate the camera.
- Memoize geometries, materials, and expensive computed data.
- Avoid creating new Three objects inside render.
- Dispose unused resources.

## Accessibility

Required:

- Real HTML headings, body copy, CTAs, forms, and nav.
- Visible focus states.
- Keyboard path to all core actions.
- `prefers-reduced-motion` support.
- Static or simplified fallback for low-power/mobile/reduced-motion contexts.
- Alt text or accessible labels for important non-decorative images.
- Sufficient contrast over video/canvas.
- No essential information hidden inside canvas-only labels.
- Do not require sound.

For interactive 3D:

- Provide an equivalent HTML control or summary.
- Make hotspots reachable through DOM controls.
- Avoid trapping keyboard focus in the canvas.
- Add a "skip experience" path for game-like navigation.

## Browser QA

Before delivery:

- Test desktop wide, laptop, tablet, and mobile widths.
- Test Chrome and Safari when available.
- Check console logs after load and after scroll interactions.
- Toggle reduced motion.
- Throttle network or simulate slow load when possible.
- Confirm all CTAs are clickable above the canvas.
- Confirm no horizontal scroll unless intentionally designed.
- Confirm text never overlaps or clips.
- Confirm videos have posters and do not block first content.

## Canvas Blank-Screen Checks

After significant 3D changes, use browser screenshots and inspect:

- Canvas exists.
- Canvas has non-background pixels.
- Model is framed in camera.
- Lighting is sufficient.
- Materials are visible against background.
- No loading overlay remains stuck.
- No WebGL context lost errors.
- No CORS errors for models, textures, HDRIs, or video.
- No black-only frame from postprocessing chain.

Common fixes:

- Move camera back or lower field of view.
- Add ambient or environment light.
- Confirm model scale and origin.
- Confirm Suspense fallback resolves.
- Set transparent/alpha correctly.
- Remove or reorder broken postprocessing pass.
- Ensure texture paths survive the bundler and deployment.

## Release Checklist

Use this checklist before final response:

- Build/lint/test commands run or explain why not.
- Dev server started if required.
- Desktop screenshot verified.
- Mobile screenshot verified.
- Canvas nonblank verified.
- Console errors reviewed.
- Performance budget reviewed.
- Reduced-motion behavior checked.
- Accessibility basics checked.
- Source/asset attribution noted.
- Known limitations listed.
