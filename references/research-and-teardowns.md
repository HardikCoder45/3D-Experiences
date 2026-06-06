# Research and Teardowns

## Table of Contents

- Research loop
- Teardown template
- Patterns from researched examples
- Case-study pattern library
- Build archetypes
- Image and video analysis
- Search prompts

## Research Loop

Use this loop when the user asks for beautiful websites, internet research, inspiration, screenshots, videos, blogs, or repos.

1. Collect sources:
   - Live examples: studio sites, portfolio sites, product launches, Awwwards WebGL/3D/Three.js directories, mesh3d, Godly, Codrops demos.
   - Technical sources: official docs, primary GitHub repos, first-party case studies.
   - Learning sources: Codrops tutorials, official examples, course pages, YouTube pages with visible timestamps or transcripts.

2. Inspect the page:
   - Load the site in a browser when possible.
   - Record desktop and mobile first-viewport behavior.
   - Count whether the site uses canvas, video, heavy image sequences, Spline embeds, or ordinary DOM animation.
   - Check whether text is real HTML or rendered into canvas.
   - Notice loading screens, scroll prompts, cursor states, sound toggles, and fallback behavior.

3. Extract patterns:
   - First viewport: headline position, object scale, camera angle, visual contrast, CTA clarity.
   - Interaction: scroll, drag, hover, cursor-follow, keyboard, game controls, configurator controls.
   - Scene grammar: floating hero object, world map, product exploded view, particle field, gallery carousel, liquid shader, data globe, room/world.
   - Motion grammar: scrubbed camera moves, pinned sections, parallax layers, inertia, reveals, snapping, transitions, idle loops.
   - Art direction: materials, lighting, color palette, typography, texture density, image treatment, sound.
   - Build signals: Three.js, R3F, Spline, GSAP, Astro, Next.js, WebGPU, shaders, video loops, glTF.

4. Decide what to keep:
   - Keep: interaction principles, composition ratios, staging ideas, sequencing patterns.
   - Replace: brand assets, exact copy, exact models, exact shader recipes, exact layout.
   - Improve: accessibility, load time, mobile fallback, CTA clarity, content density.

## Teardown Template

For each researched site, capture:

```md
### Site Name

- URL:
- Category:
- First impression:
- First viewport:
- Primary 3D idea:
- Interaction model:
- Motion model:
- Image/video/model strategy:
- Technical clues:
- What works:
- What feels risky:
- Original rebuild plan:
```

## Patterns from Researched Examples

### Lusion

Source: https://lusion.co/

Observed pattern:
- Large direct headline with a single inspectable 3D object field below.
- Multiple canvases and scroll-led portfolio structure.
- Work labels combine concept, web, design, development, 3D, animation, and video.
- The page sells creative capability by showing 3D as evidence.

Build lesson:
- Make the first 3D scene legible before making it complex.
- Use one dominant visual object or system, not many unrelated gimmicks.
- Let portfolio or feature sections feel like proof of the visual promise.

### Bruno Simon Portfolio

Sources: https://bruno-simon.com/ and gallery writeups such as https://mesh3d.gallery/makers/bruno-simon

Observed pattern:
- Portfolio becomes a drivable 3D world.
- The interaction metaphor is immediately understandable.
- Physics and navigation are part of identity, not decoration.

Build lesson:
- Use game-like controls only when exploration itself communicates the personality or product.
- Add an accessible non-game path for projects, contact, and essential content.

### Awwwards WebGL and Three.js Directories

Sources:
- https://www.awwwards.com/websites/webgl/
- https://www.awwwards.com/awwwards/collections/three-js/

Observed pattern:
- Useful for scouting current visual tropes, tags, award-level polish, and technology labels.
- Also contains many slow or overdesigned sites.

Build lesson:
- Treat awards directories as visual research, not quality proof.
- Always verify load time, mobile behavior, and business clarity.

### Codrops WebGL Tutorials

Sources include scroll/refraction, WebGL carousel, shader transitions, postprocessing, GPGPU particles, raymarching, and dual-scene reveal articles.

Observed pattern:
- Codrops articles often isolate one advanced effect into a rebuildable technique.
- Many effects are better as a single section than as a whole-site foundation.

Build lesson:
- Pick one signature effect per page.
- Wrap complex shader or postprocessing work in a small component boundary.

### Three.js Journey and JavaScript Mastery

Sources:
- https://threejs-journey.com/
- https://jsmastery.com/module/build-and-deploy-a-3d-web-developer-portfolio-react-three-js-gsap

Observed pattern:
- The course structure moves from basics to models, shaders, postprocessing, physics, and portfolio-level work.
- Portfolio tutorials often sequence React setup, Tailwind, hero model, scroll animation, sections, contact, and deployment.

Build lesson:
- Use this sequence for agent planning, but raise the design bar with custom concept, original assets, and stronger QA.

### Spline

Source: https://docs.spline.design/doc/exporting-as-code/docDdDWmkQri

Observed pattern:
- Spline can export to Vanilla JS, React, Next.js, Three.js, and R3F-related workflows.
- It is fast for generated 3D hero scenes, UI scenes, simple interactions, and designer-owned assets.

Build lesson:
- Use Spline when speed and art direction matter more than custom low-level control.
- Lazy-load and test Spline scenes carefully because embeds can dominate page weight.

## Case-Study Pattern Library

### Active Theory And Dreamwave-Style Microverses

Pattern:
- The website or event space is the product proof.
- 3D, XR, realtime state, and social/explorable spaces are framed as experience design, not decorative graphics.

Build lesson:
- Use worlds when the user's task benefits from orientation, exploration, presence, or participation.
- Mirror all important world destinations in simple HTML lists.

### Lusion Oryzo And Hybrid Fidelity

Pattern:
- Use the right medium for each moment: offline-rendered or generated video for complex cloth/fluid/cloud motion, optimized GLB for inspectable objects, shaders for transitions, DOM for content.

Build lesson:
- Do not force everything into real-time WebGL.
- The premium result often comes from combining video, stills, GLB, and DOM with a coherent art direction.

### Lusion Devin AI And SaaS Clarity

Pattern:
- Abstract AI software is made concrete through restrained spatial metaphors, controlled motion, and product UI proof.

Build lesson:
- For AI/SaaS, clarity beats noise. Use 3D to reveal system behavior, then show real interface or outcome proof.

### Immersive Garden And Studio Identity

Pattern:
- Studio sites use navigation, transitions, case-study indexing, and motion language as proof of craft.

Build lesson:
- The system must feel useful as well as beautiful. Make work, contact, and case-study paths easy to scan.

### Product Configurator Case Studies

Pattern:
- Real configurators are stateful commerce/product systems: named mesh parts, variant state, pricing, inventory, shareable URLs, screenshots, material libraries, and cart validation.

Build lesson:
- Treat the model and the business state as one product system. A beautiful model is not enough.

### AI Tutorial Workflow

Pattern:
- AI-assisted builders move fastest when screenshots, generated assets, GitHub/Vercel deploy loops, Spline scenes, and browser QA are connected explicitly.

Build lesson:
- Use tutorials for sequencing and prompt patterns. Use official docs for APIs. Use original assets for the final site.

## Build Archetypes

### Cinematic SaaS Launch

Use for AI tools, infrastructure, developer platforms, fintech, security, data products.

- Hero: product UI or abstract engine assembling in 3D.
- Motion: pinned scroll, interface layers, data particles, camera dolly.
- Assets: crisp UI screenshots, generated object renders, subtle video loop.
- Avoid: vague neon tunnels, unreadable glass cards, meaningless particle storms.

### Product Configurator

Use for hardware, fashion, luxury, furniture, vehicles, devices.

- Hero: inspectable product model with material variants.
- Motion: rotation, exploded view, annotation pins, zoom to details.
- Assets: optimized GLB, HDRI, PBR textures, variant swatches.
- Avoid: large uncompressed models, canvas-only product specs, invisible CTAs.

### Portfolio World

Use for creative developers, 3D artists, game designers, studios.

- Hero: explorable room, island, vehicle world, lab, desk, city, gallery.
- Motion: short onboarding, keyboard/mouse controls, hotspots.
- Assets: low-poly or stylized models, ambient loops, project portals.
- Avoid: forcing every visitor through a slow game before contact info.

### Interactive Gallery

Use for agencies, photographers, events, culture, fashion.

- Hero: WebGL image planes, shader transitions, carousel, drag/swipe.
- Motion: inertia, hover distortion, scroll-scrub transitions.
- Assets: high-quality images, compressed responsive sizes, optional depth maps.
- Avoid: decorative distortion that harms the actual work.

### Data or AI Command Center

Use for analytics, cybersecurity, AI orchestration, observability.

- Hero: 3D graph, globe, flow field, spatial dashboard, agent network.
- Motion: subtle idle motion, data pulses, focus transitions.
- Assets: synthetic data visuals, UI panels, animated lines.
- Avoid: overused blue dashboards without a concrete product story.

### AI Video-Led Website

Use for cinematic brand launches or storytelling when original footage matters.

- Hero: generated or edited video loop, HTML headline over full-bleed media.
- Motion: video as atmosphere, DOM sections as narrative, optional 3D overlays.
- Assets: short loop, poster image, captions, static fallback.
- Avoid: video that makes text unreadable or delays content.

## Image and Video Analysis

When researching a site's imagery, record:

- Subject: object, person, environment, product, interface, abstract form.
- Camera: macro, wide, orthographic, isometric, first-person, top-down.
- Lighting: softbox, rim light, neon, studio, volumetric, HDRI, ambient.
- Material: glass, metal, clay, velvet, holographic, translucent, wireframe, toon.
- Depth: foreground object, mid-ground content, background particles or architecture.
- Color: dominant hue, accent hue, neutral field, contrast ratio.
- Motion potential: orbit, dolly, push-in, reveal, explode, assemble, melt, wave, particle.
- Copy relationship: whether image clarifies the offer or just creates mood.

Never download, reuse, or trace commercial images without permission. Use them as analysis input and create original assets.

## Search Prompts

Use focused searches, then inspect the best results:

- `best WebGL Three.js websites 2026`
- `Awwwards WebGL SaaS 3D website`
- `site:tympanus.net/codrops Three.js React Three Fiber GSAP`
- `site:github.com react three fiber portfolio source code`
- `site:youtube.com Three.js GSAP 3D portfolio tutorial`
- `Spline React Next.js 3D website export docs`
- `WebGL product configurator Three.js case study`
- `interactive 3D website case study WebGL agency`
