# Creative Direction

## Table of Contents

- Creative director mode
- Hero rules
- Motion rules
- 3D rules
- Premium UI rules
- AI image prompts
- AI video prompts
- AI 3D and Spline prompts
- Detail checklist

## Creative Director Mode

Before generating a page, analyze:

- Industry
- Target customer
- Brand positioning
- Competitors
- Emotional response desired
- What the user should believe after 5 seconds
- What the user should do next

Then determine:

- Visual style
- Animation style
- Color system
- Layout strategy
- 3D opportunities
- Video opportunities
- Required assets
- Fallbacks

Think like a creative director first and an engineer second.

## Hero Rules

The hero must immediately communicate value and include:

- Strong headline
- Concise subheadline
- Clear CTA buttons
- One dominant visual system
- A hint of the next section on common desktop and mobile viewports

Include one of:

- Animated 3D scene
- Cinematic AI video
- Floating 3D product/system object
- Interactive product showcase
- Shader or particle visual tied to the message

Avoid:

- Static boring hero sections
- Split layout where the real experience is trapped in a decorative card
- Generic gradient backgrounds
- Abstract 3D that says nothing about the product
- Text over busy video without contrast control

## Motion Rules

Use motion intentionally.

Include:

- Scroll-triggered progress where it clarifies story
- Fade/clip/scale reveals
- Parallax depth layers
- Camera movement linked to section changes
- Staggered feature reveals
- Hover states with small material or lighting changes
- Short loading transition when heavy assets are unavoidable

Avoid:

- Excessive spinning
- Distracting idle movement
- Random effects that do not support story
- Constant animation on all devices
- Scroll hijacking that harms reading

Motion should answer: "What changed, why now, and what should the user notice?"

## 3D Rules

Use 3D when it can:

- Make a product inspectable
- Explain a system
- Create a memorable brand world
- Show scale, depth, assembly, transformation, or flow
- Turn an ordinary portfolio or demo into an experience

Good 3D ingredients:

- Floating objects
- Glass or translucent layers
- Dynamic lighting
- Particle/data flows
- Depth layers
- Interactive hotspots
- Product exploded views
- Camera rigs
- Postprocessing with restraint

Avoid:

- Heavy models with no interaction
- Decorative blobs unrelated to content
- Canvas text replacing real HTML copy
- Tiny 3D objects that cannot be inspected
- Scenes that collapse on mobile

## Premium UI Rules

Use:

- Large but controlled typography
- Strong spacing
- Subtle borders
- Crisp iconography
- Dense but readable feature proof
- Soft depth and shadow where useful
- Color swatches and segmented controls for options
- Real controls for demos and configurators

Avoid:

- Bootstrap-like generic sections
- Crowded card walls
- One-note palettes
- Overly rounded cards unless the brand requires it
- UI cards inside UI cards
- In-app instructions explaining obvious design choices

## AI Image Prompts

Use this formula:

```text
Create an original [format] for a premium [industry] website.
Subject: [specific product/object/system].
Composition: [camera angle, layout, foreground/midground/background].
Material and lighting: [glass, metal, softbox, rim light, volumetric, HDRI].
Style: [cinematic, editorial, technical, playful, luxury, minimal].
Color: [palette with accent].
Motion potential: [what could animate later].
Constraints: no text, no logos, no stock-photo look, no generic corporate people, clean negative space for HTML headline.
```

Example:

```text
Create an original hero render for a premium AI infrastructure website. Subject: a translucent glass compute core assembling from modular chips and luminous data filaments. Composition: low-angle macro view, object centered slightly right, dark neutral studio background, generous empty space on the left for HTML headline. Material and lighting: frosted glass, brushed titanium, blue-white rim light, soft volumetric haze, subtle caustics. Style: cinematic technical luxury, physically plausible, sharp product photography. Color: graphite, white, electric cyan accent. Motion potential: chips can assemble and filaments can pulse. Constraints: no text, no logos, no stock-photo look, no people.
```

## AI Video Prompts

Use for Veo, Kling, Runway, Luma, or similar tools.

Formula:

```text
Generate a [duration] seamless website background loop for [brand/site].
Scene: [specific visual].
Camera: [push-in/orbit/dolly/pan/static].
Motion: [particles, product assembly, light sweep, fluid, UI layers].
Lighting: [details].
Mood: [emotion].
Loop: start and end should match.
Safe area: keep [region] calm for HTML text.
Constraints: no readable text, no logos, no flicker, no sudden cuts, no faces unless requested.
```

Example:

```text
Generate a 6-second seamless website hero loop for a premium cybersecurity platform. Scene: a glass vault-like data core surrounded by thin encrypted light trails. Camera: slow forward dolly with slight parallax, no rotation past 15 degrees. Motion: trails flow inward, suspicious red shards are isolated and fade into transparent containment fields. Lighting: dark graphite studio, cool white rim light, small red accent only on threats. Mood: calm, intelligent, controlled. Loop: start and end match without a visible cut. Safe area: left third remains dark and calm for HTML headline. Constraints: no readable text, no logos, no flicker, no explosions.
```

## AI 3D and Spline Prompts

Use this formula for text-to-3D or Spline scene planning:

```text
Create a web-optimized 3D [object/scene] for a [website type].
Geometry: [simple, readable forms].
Materials: [PBR materials].
Scale: [hero object / small icon / environment].
Animation: [idle loop or interaction state].
Interactivity: [hover, drag, scroll, click].
Export target: GLB or Spline React embed.
Constraints: low polygon count, clean topology, separate named parts, no embedded text, mobile-friendly silhouette.
```

Example:

```text
Create a web-optimized 3D hero object for an AI research assistant landing page. Geometry: a layered knowledge orb made of 12 floating translucent panels orbiting a small luminous core. Materials: frosted glass panels, satin white frame, subtle iridescent edges. Scale: one central hero object occupying 45 percent of desktop viewport and 70 percent of mobile width. Animation: slow breathing loop, panels separate slightly on hover, core pulse syncs with scroll. Export target: GLB with separate named parts for panels, core, and rings. Constraints: low polygon count, clean topology, no embedded text, strong silhouette, mobile-friendly.
```

## Detail Checklist

Polish small details:

- Loading state matches the brand world.
- Cursor feedback exists only where interaction exists.
- Hero object has a strong silhouette at mobile size.
- 3D does not cover CTA buttons.
- CTAs stay clickable above the canvas.
- The first scroll reveals something meaningful.
- Section transitions have a reason.
- Every glow has a light source.
- Every glass object has enough contrast.
- Text is not placed over high-frequency texture.
- Mobile experience is intentionally simpler, not broken.
- Reduced-motion users get the same information.
