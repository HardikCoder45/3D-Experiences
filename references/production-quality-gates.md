# Production Quality Gates

Use this before shipping any complex 3D/WebGL/AI-asset website, or when the site feels visually impressive but fragile. A premium experience is not finished until it loads, degrades, responds, and deploys reliably.

## Gate 0: Architecture

Pass criteria:
- Critical copy, navigation, CTAs, and forms are real HTML.
- 3D is a canvas island or integrated layer, not the entire page.
- Above-fold assets are intentionally preloaded; below-fold assets are lazy-loaded.
- Mobile and reduced-motion fallbacks exist before heavy effects are added.
- Asset manifest and motion timeline exist for non-trivial builds.

Recommended files:

```text
src/
  components/
    three/
      HeroScene.tsx
      ProductModel.tsx
      SceneQuality.ts
    sections/
      Hero.tsx
      Features.tsx
  lib/
    assets.manifest.ts
    timeline.manifest.ts
    quality-profile.ts
public/
  assets/
    images/
    videos/
    models/
    hdr/
```

## Gate 1: Asset Manifest

Every production asset needs:

- Owner.
- Source/provider.
- License or usage right.
- Prompt or URL.
- Original file path.
- Optimized file path.
- Target max dimensions or triangle count.
- Target file weight.
- Integration path.
- Fallback path.
- QA notes.

Example:

```ts
export const assets = [
  {
    id: "hero-core",
    role: "above-fold R3F hero model",
    source: "generated with Tripo, cleaned in Blender",
    license: "owned/generated; checked 2026-06-06",
    original: "assets-source/hero-core/source.glb",
    optimized: "/assets/models/hero-core.glb",
    budget: { maxKb: 1800, maxTriangles: 80000 },
    preload: true,
    fallback: "/assets/images/hero-core-poster.webp",
    qa: ["visible at 1440x900", "visible at 390x844", "materials correct"],
  },
] as const;
```

Fail if:
- A generated provider URL is used as the only production URL.
- License/source is unknown.
- Huge source files are shipped directly.
- A model or video lacks a static fallback.

## Gate 2: Scroll And Camera Choreography

Define scroll behavior before implementing it.

Timeline manifest:

```ts
export const heroTimeline = [
  {
    label: "intro",
    range: [0, 0.2],
    camera: { position: [0, 1.2, 6], target: [0, 0.4, 0] },
    model: { rotation: [0, 0.15, 0], scale: 1 },
    dom: { headline: "visible", proofPanel: "hidden" },
    fallback: "static hero poster",
  },
  {
    label: "assemble",
    range: [0.2, 0.58],
    camera: { position: [1.4, 0.9, 3.4], target: [0, 0.2, 0] },
    model: { rotation: [0, 1.2, 0], scale: 1.08 },
    dom: { headline: "fade-out", proofPanel: "fade-in" },
    fallback: "non-pinned feature cards",
  },
] as const;
```

Pass criteria:
- ScrollTrigger or R3F scroll ranges map to named narrative beats.
- Pinning is limited and tested on mobile.
- Browser back/forward and anchor links still work.
- Scroll animations are disabled or simplified when `prefers-reduced-motion: reduce`.

## Gate 3: Shader And Postprocessing Discipline

Pass criteria:
- Base scene renders correctly with no postprocessing.
- Effects are added one at a time.
- Expensive effects have quality tiers.
- Mobile and reduced-motion disable or simplify heavy effects.
- Text is not inside the postprocessed canvas if it must remain readable.

Quality tier example:

```ts
export const quality = {
  desktopHigh: { dpr: [1, 1.75], bloom: true, dof: true, particles: 9000 },
  desktopLow: { dpr: [1, 1.25], bloom: true, dof: false, particles: 3000 },
  mobile: { dpr: [1, 1.2], bloom: false, dof: false, particles: 900 },
  reducedMotion: { dpr: [1, 1], bloom: false, dof: false, particles: 0 },
} as const;
```

## Gate 4: glTF/GLB Optimization

Workflow:

```text
source file
  -> inspect
  -> clean in Blender
  -> preserve named nodes/materials needed by code
  -> export GLB
  -> optimize with glTF-Transform
  -> inspect optimized file
  -> convert to typed component with gltfjsx when useful
  -> visual compare in browser
```

Commands:

```bash
gltf-transform inspect public/assets/models/source.glb
gltf-transform optimize public/assets/models/source.glb public/assets/models/hero.glb --texture-compress webp
npx gltfjsx public/assets/models/hero.glb --transform --types
```

Pass criteria:
- Unused meshes, cameras, lights, materials, textures, and animations are removed.
- Transforms applied.
- Origin/pivot correct.
- Texture resolution is appropriate.
- Named nodes expected by code still exist.
- Model loads from final deployed URL, not just local filesystem.

## Gate 5: Accessibility And Fallbacks

Pass criteria:
- Site works without WebGL for essential reading and conversion.
- Reduced-motion mode removes non-essential large motion.
- Keyboard users can reach every control.
- Focus states are visible.
- Buttons, swatches, tabs, sliders, and toggles use semantic controls.
- Auto-playing background video is muted and has a poster.
- Audio is optional and user-controlled.
- No essential text is baked into a canvas, generated image, or video.

Reduced-motion pattern:

```css
@media (prefers-reduced-motion: reduce) {
  .motion-layer {
    animation: none;
    transform: none;
  }
}
```

```ts
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduceMotion) {
  disableScrollScrubbedCamera();
  showStaticPoster();
}
```

## Gate 6: Performance Budget

Default targets:

| Asset/type | Target |
| --- | --- |
| Above-fold image/poster | Under 500 KB when possible |
| Hero video | 4 to 8 seconds, muted, compressed, poster available |
| Hero GLB | Prefer under 2 MB, justify larger |
| Texture maps | 1K default, 2K only for close inspection |
| DPR | Cap around 1.5 to 1.75 desktop, lower mobile |
| Mobile | Static or simplified scene if necessary |
| Render loop | Demand-based or throttled when scene is mostly static |

Check:
- Lighthouse or equivalent.
- Browser performance trace for jank.
- Network waterfall for giant media.
- WebGL draw calls and texture memory where possible.
- Hydration time if Next.js.

## Gate 7: Browser QA

Minimum manual/browser checks:

- Desktop screenshot around 1440x900.
- Mobile screenshot around 390x844.
- Wide desktop screenshot if hero composition is special.
- Console errors.
- Network 404s and MIME/CORS issues.
- Canvas pixel nonblank check.
- Reduced motion check.
- Keyboard tab path.
- Pointer/touch interactions.
- Text overlap and horizontal scroll.

Playwright-style smoke test:

```ts
import { expect, test } from "@playwright/test";

test("3D page renders visibly", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("canvas")).toBeVisible();

  const box = await page.locator("canvas").boundingBox();
  expect(box?.width).toBeGreaterThan(100);
  expect(box?.height).toBeGreaterThan(100);

  const screenshot = await page.screenshot({ fullPage: true });
  expect(screenshot.length).toBeGreaterThan(20_000);
});
```

Canvas pixel check:

```ts
const nonBlank = await page.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return true; // WebGL canvas cannot always be read; fallback to screenshot checks.
  const data = ctx.getImageData(0, 0, Math.min(canvas.width, 64), Math.min(canvas.height, 64)).data;
  return data.some((value) => value !== 0);
});
expect(nonBlank).toBeTruthy();
```

For visual regression, use `expect(page).toHaveScreenshot()` only after dynamic media, fonts, dates, random particles, and cursor states are made deterministic or masked.

## Gate 8: Deployment Readiness

Pass criteria:
- `npm run build` or equivalent passes.
- Lint/typecheck/test commands pass or failures are documented.
- Preview deployment loads all GLB, HDR, video, image, and font assets.
- Cache headers are appropriate for static assets.
- Large assets come from intended storage/CDN.
- Environment variables are present and server-only secrets are not bundled.
- Open Graph image works.
- Fallback content works if WebGL or video fails.
- Analytics/privacy requirements are respected.

Deployment checklist:

```md
- [ ] Local build passes
- [ ] Desktop screenshot checked
- [ ] Mobile screenshot checked
- [ ] Reduced motion checked
- [ ] Keyboard path checked
- [ ] Console clean
- [ ] Network clean
- [ ] Preview URL checked
- [ ] Asset manifest updated
- [ ] Source/license manifest updated
- [ ] Known limitations reported
```

## Failure Diagnosis

Blank canvas:
- Check console for loader/CORS/MIME errors.
- Confirm model path works in browser.
- Confirm camera sees the object.
- Confirm lights/materials are not black.
- Confirm canvas has dimensions.
- Confirm SSR did not import Three.js server-side.

Janky scroll:
- Reduce pinned sections.
- Lower particles/effects.
- Cap DPR.
- Avoid updating React state on scroll.
- Debounce expensive DOM measurements.
- Disable smooth-scroll conflict.

Huge page:
- Compress video.
- Resize images.
- Optimize GLB.
- Remove unused Lottie frames/assets.
- Lazy-load below-fold 3D.
- Move large assets to CDN/storage.

Looks good locally but broken on deploy:
- Check case-sensitive file paths.
- Check `public/` paths.
- Check CORS/MIME for `.glb`, `.hdr`, `.ktx2`, `.wasm`, `.mp4`, `.webm`.
- Check environment variables.
- Check provider URLs expired.

