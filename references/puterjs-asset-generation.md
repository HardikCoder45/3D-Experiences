# Puter.js Asset Generation

## Table of Contents

- What Puter.js adds
- Installation
- Image generation
- Video generation
- Prompt refinement
- Saving generated assets
- In-app asset workbench
- React integration
- Pipeline example
- Safety and UX rules
- Troubleshooting

## What Puter.js Adds

Puter.js is useful when the website itself should generate or manage assets without a custom backend.

Use it for:

- Text-to-image generation for hero renders, posters, thumbnails, textures, and mood frames.
- Text-to-video generation for cinematic loops where available.
- Text or multimodal prompt refinement with AI chat.
- User-owned cloud storage for generated files.
- Hosting simple generated static sites or previews.

Do not use it blindly for:

- Server-side secret workflows.
- Heavy model optimization.
- Replacing image compression, GLB optimization, or video transcoding.
- Essential page rendering that must work without third-party SDK availability.

## Installation

Browser script:

```html
<script src="https://js.puter.com/v2/"></script>
```

React/Next.js pattern:

```tsx
useEffect(() => {
  if (document.querySelector("script[data-puter]")) return;
  const script = document.createElement("script");
  script.src = "https://js.puter.com/v2/";
  script.async = true;
  script.dataset.puter = "true";
  document.body.appendChild(script);
}, []);
```

Type guard:

```ts
function getPuter() {
  const puter = (window as any).puter;
  if (!puter) throw new Error("Puter.js is still loading");
  return puter;
}
```

## Image Generation

Use `puter.ai.txt2img()` for generated images.

Basic pattern:

```html
<script src="https://js.puter.com/v2/"></script>
<script>
  async function generateHeroImage() {
    const image = await puter.ai.txt2img(
      "A cinematic glass AI command core, premium SaaS hero render, no text, no logo, dark graphite studio, cyan rim light"
    );
    document.body.appendChild(image);
  }
</script>
```

Test UI without consuming credits when appropriate:

```js
const image = await puter.ai.txt2img("A simple website hero image", true);
```

Use model or quality options when the target environment supports them:

```js
const image = await puter.ai.txt2img("A premium glass product render, no text", {
  model: "gpt-image-1.5",
  quality: "low",
});
```

Use for:

- Hero concept images.
- Video poster frames.
- Feature section art.
- Texture source images.
- Storyboard frames for later video generation.

Prompt requirements:

- Include subject, composition, lighting, materials, style, palette, safe area, and constraints.
- Always include "no text, no logo, no watermark" unless the user explicitly asks otherwise.
- Describe how the image will sit in layout.

Example website-ready prompt:

```text
Create an original hero render for an AI automation platform. Subject: a translucent orchestration engine made of floating glass panels, small luminous agent nodes, and thin data paths. Composition: object on right side, left third calm and dark for HTML headline, slight low-angle camera, 16:9. Lighting: graphite studio, soft white key light, cyan rim light, tiny magenta accents on active nodes. Materials: frosted glass, satin metal, subtle holographic edge glow. Style: premium product render, cinematic but clean. Constraints: no text, no logos, no watermark, no people, no stock-photo look.
```

## Video Generation

Use `puter.ai.txt2vid()` when available in the target environment.

Basic pattern:

```html
<script src="https://js.puter.com/v2/"></script>
<script>
  async function generateLoop() {
    const video = await puter.ai.txt2vid(
      "A 6-second seamless loop of glass data streams flowing into a calm AI command core, slow forward dolly, dark studio, cyan rim light, no text, no logo"
    );
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = true;
    document.body.appendChild(video);
  }
</script>
```

Test UI without using credits:

```js
const video = await puter.ai.txt2vid(
  "A sunrise drone shot flying over a calm ocean",
  true
);
```

Use provider options for duration and size:

```js
const video = await puter.ai.txt2vid("A calm cinematic glass data core loop", {
  model: "sora-2-pro",
  seconds: 8,
  size: "1280x720",
});
```

Save generated video directly to Puter filesystem when supported:

```js
const video = await puter.ai.txt2vid("A 6-second seamless product loop", {
  seconds: 6,
  size: "1280x720",
  puter_output_path: "generated/hero-loop.mp4",
});
```

Use for:

- Cinematic hero backgrounds.
- Small looping feature visuals.
- Storyboards for a later manually compressed video asset.

Always:

- Generate short loops.
- Keep safe area for HTML text.
- Export or re-save a poster image.
- Compress before production use.
- Provide static fallback.

## Prompt Refinement

Use `puter.ai.chat()` to transform a user request into a professional asset prompt.

Example:

```js
const assetBrief = {
  brand: "OmniX",
  industry: "AI agent platform",
  mood: "premium, cinematic, precise",
  asset: "hero render",
};

const response = await puter.ai.chat(`
Turn this asset brief into one detailed text-to-image prompt.
Return only the final prompt.
Brief: ${JSON.stringify(assetBrief)}
`);
```

Use chat for:

- Expanding vague user prompts.
- Creating multiple art directions.
- Generating negative prompts or constraints.
- Turning a website concept into an asset manifest.
- Analyzing user-provided images when multimodal chat is supported.

## Saving Generated Assets

Generated image/video DOM elements are good for preview, but production workflows need files or URLs.

Common storage pattern:

```js
async function imageElementToBlob(img) {
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0);
  return await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

async function saveGeneratedImage(img, name = "hero-concept.png") {
  const blob = await imageElementToBlob(img);
  await puter.fs.write(name, blob, { createMissingParents: true, overwrite: true });
  return await puter.fs.getReadURL(name);
}
```

If the generated element exposes a `src` URL:

```js
const result = await puter.ai.txt2img(prompt);
const blob = await fetch(result.src).then((res) => res.blob());
await puter.fs.write("generated/hero-concept.png", blob, {
  createMissingParents: true,
  overwrite: true,
});
const url = await puter.fs.getReadURL("generated/hero-concept.png");
```

For user-supplied assets:

```js
const file = document.querySelector("input[type=file]").files[0];
await puter.fs.upload([file]);
```

## In-App Asset Workbench

For a Draftly-style website generator, create an internal workbench:

1. User enters business prompt.
2. AI creates creative brief.
3. AI creates asset manifest.
4. User approves or edits.
5. Puter.js generates images or videos.
6. Generated assets are saved to cloud storage.
7. The builder uses read URLs or downloads assets into the project.
8. Website code references optimized local copies for production.

UI controls:

- Prompt textarea.
- Style preset segmented control.
- Asset type tabs: hero image, poster, video loop, texture, moodboard.
- Generate button.
- Variant gallery.
- Save selected asset.
- Copy read URL.
- Download asset.
- Regenerate with locked seed/style when supported.

## React Integration

Example component:

```tsx
"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    puter?: any;
  }
}

export function PuterImageGenerator() {
  const [ready, setReady] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (window.puter) {
      setReady(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://js.puter.com/v2/";
    script.async = true;
    script.onload = () => setReady(true);
    document.body.appendChild(script);
  }, []);

  async function generate() {
    if (!window.puter || !prompt.trim()) return;
    setBusy(true);
    try {
      const image = await window.puter.ai.txt2img(prompt);
      setImageUrl(image.src);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} />
      <button type="button" disabled={!ready || busy} onClick={generate}>
        {busy ? "Generating" : "Generate"}
      </button>
      {imageUrl ? <img src={imageUrl} alt="Generated website asset preview" /> : null}
    </section>
  );
}
```

Production upgrades:

- Add error messages.
- Add cancellation or disable repeated clicks.
- Store prompt history.
- Add save-to-files button.
- Add image compression before production export.
- Add static fallback if Puter.js cannot load.

## Pipeline Example

Goal: generate a cinematic hero image and use it in a Next.js landing page.

1. Create prompt from creative brief:

```text
Premium AI operations website hero image, glass command core, left third negative space, no text, no logos...
```

2. Generate:

```js
const img = await puter.ai.txt2img(prompt);
```

3. Save to Puter cloud:

```js
const blob = await fetch(img.src).then((res) => res.blob());
await puter.fs.write("omni-hero-concept.png", blob);
const publicUrl = await puter.fs.getReadURL("omni-hero-concept.png");
```

4. Download or import into project:

```text
public/assets/omni-hero-concept.webp
```

5. Optimize:

```bash
# Use the repo's image optimizer, sharp script, or manual conversion.
```

6. Use in page:

```tsx
<img
  src="/assets/omni-hero-concept.webp"
  alt=""
  className="absolute inset-0 h-full w-full object-cover"
/>
```

7. Verify:
- Check first viewport readability.
- Check mobile crop.
- Check file size.
- Check fallback if generation assets are unavailable.

## Safety and UX Rules

- Do not auto-trigger sign-in on load. Use a user click.
- Explain when generated assets are saved to cloud storage.
- Provide delete/export controls for user-generated assets.
- Avoid generating copyrighted characters, logos, or branded assets unless user has rights.
- Use generated assets as drafts until optimized and reviewed.
- Keep production websites functional if Puter.js fails to load.

## Troubleshooting

Problem: `puter` is undefined.
- SDK script has not loaded. Wait for `script.onload` or show a disabled state.

Problem: Generated image appears in preview but cannot be saved.
- Check whether the image exposes `src`.
- Convert through canvas only when CORS permits it.
- Use fetch-to-blob when possible.

Problem: Video is too large.
- Treat Puter output as source material and compress before shipping.

Problem: The generated asset has text artifacts.
- Add no text, no logo, no watermark, no UI text, no letters.
- Put all copy in HTML.

Problem: The art is pretty but irrelevant.
- Add product-specific subject, use case, and motion role.
