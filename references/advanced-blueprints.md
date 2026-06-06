# Advanced Blueprints

Use these blueprints when the user wants a "next level" site with a strong concept, not just a 3D object on a landing page. They are inspired by patterns seen in high-end WebGL studios, Awwwards-style sites, product configurators, Codrops demos, and AI-assisted build tutorials. Do not copy the referenced sites. Extract the system.

## Blueprint A: Agency Proof-System

Use case:
- Creative studio, AI agency, WebGL shop, design engineer portfolio.

Inspired patterns:
- Active Theory, Resn, Lusion, Immersive Garden, Bruno Simon.
- Portfolio itself is proof of capability.
- The first viewport demonstrates the studio's taste and technical confidence before explaining services.

Experience concept:
- A live "studio instrument" where projects, capabilities, and case studies orbit as interactive artifacts in one coherent world.

First viewport:
- Full-bleed WebGL or hybrid DOM/WebGL scene.
- Short identity line and one primary CTA.
- A visible hint of project/case-study content below.

Assets:
- Project thumbnails or generated campaign frames.
- Abstract 3D identity object.
- Optional audio-reactive or pointer-reactive motion, user controlled.
- Case-study stills and video clips.

Build:
1. Define three proof pillars: design, technology, outcomes.
2. Create a hero world with each pillar as an object or zone.
3. Use scroll to move from atmosphere to evidence.
4. Keep case-study cards in HTML.
5. Add WebGL thumbnails only where they improve transitions.
6. Include a conventional project index for accessibility and scanning.

QA:
- No essential navigation only in WebGL.
- Mobile can use a simpler project feed.
- The concept should load quickly enough to prove competence.

## Blueprint B: Hybrid Fidelity Product Story

Use case:
- Luxury product, hardware startup, AI device, EV part, fashion object, architecture object.

Inspired patterns:
- Lusion-style hybrid fidelity: offline-rendered video, Houdini/Redshift-style motion, optimized GLB, shader overlays, and real-time interaction combined.

Experience concept:
- The product moves through cinematic impossible moments, then becomes inspectable in real time when detail matters.

First viewport:
- Cinematic hero loop or generated video poster.
- HTML headline and CTA.
- Product silhouette clear within 2 seconds.

Assets:
- Hero loop from generated or offline-rendered video.
- Static poster fallback.
- Optimized GLB for inspectable product.
- Material texture library.
- Detail annotation images.

Build:
1. Use video for expensive simulation moments such as cloth, fluid, smoke, clouds, or impossible morphs.
2. Use real-time GLB for rotations, material changes, and user inspection.
3. Use scroll to move from video mood to interactive model.
4. Keep data/specs as HTML annotations.
5. Use generated video only after still-frame art direction is approved.

QA:
- Video has poster and reduced-motion fallback.
- GLB detail view loads lazily.
- Product remains legible on mobile.

## Blueprint C: Commerce-Grade Configurator

Use case:
- Furniture, shoes, bags, sports gear, audio gear, bottles, cars, watches, devices.

Inspired patterns:
- Product configurator architecture from interactive 3D commerce work.
- Real business state matters as much as rendering.

Experience concept:
- The product is inspectable, configurable, shareable, and purchasable without losing cinematic polish.

First viewport:
- Product model centered.
- Price, variant controls, CTA, and key proof nearby.
- Swatches are real buttons with labels.

Assets:
- GLB with named mesh parts.
- Material library.
- HDRI/studio lighting.
- Variant thumbnails.
- Optional exploded-view animation.

Build:
1. Confirm product data: variants, pricing, inventory, SKU mapping, cart constraints.
2. Prepare GLB with named parts and materials.
3. Connect variant state to material swaps or mesh visibility.
4. Encode current configuration in URL.
5. Provide screenshot/share/export if useful for sales.
6. Validate price/inventory server-side when commerce is real.

QA:
- Every variant combination renders.
- Controls are keyboard accessible.
- Mobile controls do not cover the product.
- Large model is optimized and cached.

## Blueprint D: AI SaaS Command Clarity

Use case:
- AI agent platform, security tool, data infra, observability, workflow automation.

Inspired patterns:
- Lusion Devin AI-style restraint: make a complex AI system understandable with subtle animation and precise interaction, not noisy sci-fi clutter.

Experience concept:
- The product turns invisible automation into a readable spatial command surface.

First viewport:
- Calm 3D command core or product UI stage.
- Clear HTML headline.
- Proof points and CTA.
- Product UI visible early.

Assets:
- Real screenshots or credible HTML product mockups.
- 3D core, nodes, panels, or network object.
- Short generated background loop only if it helps mood.

Build:
1. Identify the three things the product makes clearer.
2. Map each to a scroll beat: chaos, control, outcome.
3. Use a central object/network to visualize process.
4. Bring real UI screenshots into planes or HTML cards.
5. Keep copy practical and specific.
6. Avoid dark generic "AI orb" overuse.

QA:
- Product value is understandable without canvas.
- Visual system feels trustworthy.
- Metrics/proof are readable.

## Blueprint E: Editorial Depth Gallery

Use case:
- Fashion, photography, music, film, event, architecture, cultural campaign.

Inspired patterns:
- Codrops image-plane galleries, DOM-to-WebGL sync, shader reveals, scroll velocity, horizontal parallax, infinite canvases.

Experience concept:
- Images behave like objects in a spatial editorial layout.

First viewport:
- One dominant image plane.
- Minimal headline.
- Scroll/drag affordance.

Assets:
- Cohesive image set.
- Optional displacement maps.
- Captions and metadata.
- Low-quality placeholders.

Build:
1. Normalize image aspect ratios or design intentional differences.
2. Create DOM list for captions and accessibility.
3. Mirror visible images into WebGL planes.
4. Use scroll/drag velocity to drive z-depth, distortion, or transition progress.
5. Keep shader effects subtle enough not to destroy image quality.
6. Add non-WebGL gallery fallback.

QA:
- Texture memory is controlled.
- Images remain sharp at target sizes.
- Captions are readable.
- Reduced motion uses crossfades or static layout.

## Blueprint F: Microverse/Event Lobby

Use case:
- Conference, launch event, community, metaverse-lite experience, education, festival.

Inspired patterns:
- Active Theory Dreamwave microverses and XR/event experiments.

Experience concept:
- Visitors enter a small interactive world that organizes sessions, people, content, and live moments.

First viewport:
- Lightweight world or map.
- Clear event identity and current action.
- Schedule/content path visible.

Assets:
- Low-poly environment.
- Avatar or icon system.
- Session cards.
- Sponsor/media assets.
- Optional realtime state.

Build:
1. Define the real user jobs: view schedule, join session, meet people, save content.
2. Make the 3D world an orientation layer, not a maze.
3. Mirror every world object in accessible DOM lists.
4. Use Supabase/realtime only if live state matters.
5. Add fallback schedule view.

QA:
- Users can complete the event task without learning controls.
- Mobile does not force complex navigation.
- Realtime state is resilient to disconnects.

## Blueprint G: Backstage Case Study Module

Use case:
- Agency case study, product launch recap, making-of page, sales proof.

Inspired patterns:
- Oryzo-style behind-the-scenes documentation: concept, 3D design, motion, AI exploration, production process.

Experience concept:
- The page reveals the making of the work through layered artifacts: sketches, prompts, renders, timeline, final output.

First viewport:
- Final hero result.
- Project name, role, outcome.
- Hint of process artifacts below.

Assets:
- Before/after stills.
- Prompt excerpts, not secret/private data.
- Model wireframes or Blender viewport renders.
- Timeline clips.
- Performance/results metrics.

Build:
1. Start with final result and business outcome.
2. Scroll into concept, asset pipeline, 3D/motion process, and final implementation.
3. Use 3D/wireframe overlays sparingly to explain craft.
4. Keep source/prompt/license manifest available internally.

QA:
- Does not expose client confidential material.
- Process details support credibility, not clutter.
- Media is compressed and lazy-loaded.

## Blueprint Selection Prompt

Use when the user asks for an amazing site but gives little context:

```text
Choose one primary blueprint:
- Agency Proof-System: best if the website itself must prove creative/technical skill.
- Hybrid Fidelity Product Story: best if a product/object needs cinematic desire and inspection.
- Commerce-Grade Configurator: best if users customize or buy a product.
- AI SaaS Command Clarity: best if abstract software needs to become understandable.
- Editorial Depth Gallery: best if imagery/content is the hero.
- Microverse/Event Lobby: best if users navigate events or worlds.
- Backstage Case Study Module: best if process and credibility are the product.

Then adapt:
Business:
Audience:
Conversion goal:
Hero object/media:
Motion grammar:
Asset plan:
Stack:
Fallback:
QA gates:
```

## Anti-Patterns

Avoid:
- A generic dark page with a floating sphere and vague AI copy.
- 3D trapped in a small decorative card.
- Hero videos with no product relevance.
- Cloned layouts/assets from award sites.
- Unreadable tiny product screenshots.
- Hidden navigation inside WebGL.
- Scrolljacking every section.
- Heavy postprocessing before content is clear.
- Generated assets with no license/source tracking.

