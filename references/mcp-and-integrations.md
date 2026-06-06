# MCP And Integrations

Use this reference when a build can be improved by connecting external design tools, browsers, repositories, deployments, databases, asset generators, storage, analytics, or QA services.

## Core Policy

Ask for an external connection only when it unlocks the next concrete step.

Prefer:
- Official MCPs or official APIs.
- OAuth or scoped tokens.
- Read-only access first.
- Project-scoped access over account-wide access.
- Environment variables, local secret stores, or MCP secret configuration over secrets pasted into chat.

Avoid:
- Asking for production database access when preview/staging or schema docs are enough.
- Asking for broad cloud root credentials.
- Asking the user to paste paid provider keys directly into the conversation.
- Connecting many paid media APIs before choosing one provider and defining budget.
- Scraping non-downloadable assets from websites.
- Using personal browser sessions for sensitive accounts unless the user explicitly asks.

Default sentence:

```text
This step will be better with [tool] because it gives me [specific data/action]. Please connect [MCP/API] with [read-only/project-scoped] access, or I can continue with a local placeholder path.
```

## Preferred Connection Order

1. Browser or Playwright:
   - Use for local visual QA, screenshots, console logs, network errors, responsive checks, canvas nonblank tests, and interaction testing.

2. Figma, Storybook, or Spline:
   - Use when design files, component libraries, or a 3D scene already exist.

3. Blender:
   - Use when models need cleanup, GLB export, scene inspection, generated-asset review, rendering, or material correction.

4. GitHub:
   - Use for repository discovery, PRs, Actions checks, issues, and source review.

5. Vercel:
   - Use for preview deployments, logs, environment variables, edge/function config, analytics, and production deploys.

6. Supabase, storage, or analytics:
   - Use when the site needs Auth, forms, saved generations, image/model storage, realtime state, or product telemetry.

7. Generative media APIs:
   - Use after the asset manifest, rights strategy, budget, fallback path, and server-side secret handling are defined.

## Integration Matrix

| Need | Best connection | Ask user for | Use it to do | Safety notes |
| --- | --- | --- | --- | --- |
| See local site and catch visual bugs | Browser or Playwright MCP | Local URL or permission to open | Screenshots, console, mobile, interaction checks | No secrets needed |
| Convert real design to code | Figma Dev Mode MCP | Figma desktop/server access or file link | Inspect layers, tokens, spacing, assets | Use official Figma MCP where possible |
| Match component library | Storybook/Chromatic MCP or local Storybook | Storybook URL or repo command | Inspect components and variants | Do not invent components if a library exists |
| Integrate designer-authored 3D | Spline scene/code | Public scene URL, exported code, or project access | Embed/export React scene | Keep tokens private; lazy-load |
| Clean/export models | Blender MCP/tools | Model files or permission to generate/import | Fix scale, pivot, materials, GLB export | Keep source and optimized files separate |
| Use CC0 HDRIs/textures | Poly Haven | Asset IDs or category | Download HDRIs/textures/models | Track asset IDs in manifest |
| Use licensed community models | Sketchfab API/site | Downloadable model URL/UID and license approval | Import model and optimize | License must allow intended use |
| Generate images | OpenAI Images, Ideogram, Midjourney, fal, Replicate, Puter.js | Provider choice and key/config if not Puter | Hero stills, posters, textures, storyboard frames | Paid keys server-side only |
| Generate video | Runway, Luma, Kling, Veo, Puter.js | Provider choice, budget, key/config | Short cinematic loops | Store final videos yourself |
| Generate 3D | Meshy, Tripo, Hunyuan3D, Hyper3D/Rodin, Spline AI | Provider choice, ref image/prompt, key/config | Draft GLB/FBX/object scenes | Clean in Blender before shipping |
| Save generated assets | Vercel Blob, R2, S3, Supabase Storage | Project/storage access | Persist images/videos/models | Provider generation URLs may expire |
| Capture leads or saved projects | Supabase MCP/API | Project ID and schema confirmation | Tables, RLS, Storage, Auth | Use migrations and RLS; no production writes without confirmation |
| Deploy preview/prod | Vercel MCP/API/CLI | Project access and env vars | Preview URLs, logs, deployment checks | Confirm env names and domains |
| QA flows | TestSprite, Playwright, Browser, CI | Test target and credentials if needed | Generate and run UI flows | Avoid broad account credentials |
| Monitor behavior | Vercel Analytics, PostHog, Plausible | Project access and privacy requirements | Web vitals, funnels, errors | Respect consent/privacy |

## When To Ask For API Keys

Ask for a key only when:
- The user explicitly wants that provider.
- The provider is necessary for a concrete asset or deploy step.
- A no-key local/browser option is insufficient.
- You know where the key will be stored.

Never ask:
- "Give me all your AI keys."
- "Paste your production database URL here."
- "Give admin access so I can explore."

Better prompts:

```text
For production image generation I need a server-side image API key. Please add it to your environment as OPENAI_API_KEY, or tell me to use Puter.js for browser-side generation instead.
```

```text
To deploy and inspect logs, please connect the Vercel MCP for this project or provide permission to use the Vercel CLI with the existing local token.
```

```text
To use the Figma design as the source of truth, please open the file in Figma desktop, enable the Dev Mode MCP server, and share the relevant page/frame name.
```

```text
To persist generated assets, please connect a storage option: Vercel Blob, Supabase Storage, R2, or S3. I can also keep assets local under public/assets for this prototype.
```

## Secret Handling Rules

Client-safe:
- Puter.js browser workflows for supported AI/storage/auth features.
- Public Spline scene URLs.
- Public CDN URLs for final assets.
- Publishable/anon keys only where the platform explicitly designs them for browser use.

Server-only:
- OpenAI, Runway, Luma, Kling, Meshy, Tripo, Replicate, fal, ElevenLabs, Noun Project, Sketchfab private tokens, Spline real-time API tokens, cloud storage write credentials, database service-role keys.

Implementation:
- Use `.env.local` for local development.
- Use hosting provider environment variables for deploy.
- Never commit secrets.
- Add `.env.example` with variable names only.
- Route paid generation calls through server actions, API routes, edge functions, or provider-specific secure gateways.

## Integration Decision Prompts

### Design Source

```text
Do we have a real design source?
- Figma file: ask for Figma MCP or exported frames/assets.
- Spline scene: ask for scene URL/export.
- Existing website: inspect with browser screenshots and rebuild original pattern.
- No design source: create art direction and assets from the brief.
```

### Asset Source

```text
For each asset, choose:
- User-provided
- Generated in session
- Generated in app with Puter.js
- Generated via paid server-side API
- Licensed from a library
- Modeled/cleaned in Blender
- Placeholder, explicitly marked for replacement
```

### Deployment Source

```text
For deployment:
- Local prototype: run dev server and browser QA.
- Preview: use Vercel/GitHub connection.
- Production: verify env vars, cache headers, asset storage, reduced motion, and analytics/privacy.
```

## MCP-First Workflows

### Figma To R3F Hero

1. Ask user to connect Figma MCP or provide frame exports.
2. Extract layout, tokens, typography, spacing, and hero asset dimensions.
3. Keep text and CTAs in DOM.
4. Build the 3D hero as a client island.
5. Use Figma only as visual truth; do not copy unrelated art unless rights are clear.

### Spline To Production Page

1. Ask for Spline scene URL/export or connect Spline if available.
2. Confirm object names and interaction states.
3. Embed/lazy-load the scene.
4. Add poster fallback.
5. Keep nav, SEO text, forms, and CTAs outside the Spline canvas.
6. Run browser QA for mobile crop and pointer events.

### Blender Cleanup

1. Import generated or downloaded model.
2. Inspect dimensions, hidden objects, materials, texture count, and triangle count.
3. Fix origin, scale, pivots, and material names.
4. Export optimized source GLB.
5. Run glTF-Transform.
6. Integrate with R3F/Three/Spline.

### Supabase-Powered AI Studio

Use when the website lets users generate or save assets.

1. Confirm project, schema, and RLS requirements.
2. Create tables for `projects`, `generations`, and `assets`.
3. Store generated asset metadata and storage paths.
4. Use Storage for images/videos/models.
5. Keep service-role key server-only.
6. Add delete/export flows if users own generated outputs.

### Vercel Preview Loop

1. Build locally.
2. Deploy preview.
3. Inspect logs, generated asset URLs, MIME types, and cache headers.
4. Test preview on desktop and mobile.
5. Promote production only after visual, performance, and accessibility gates pass.

## Good User Questions

Ask one to three at a time:

- "Do you want a coded R3F scene, a Spline-authored scene, or fastest prototype first?"
- "Do you already have product images, videos, or a 3D model?"
- "Can I use generated placeholder assets, or do we need licensed/production assets now?"
- "Should generated media happen inside the website with Puter.js, or during development with server-side providers?"
- "Can you connect Figma/Spline/GitHub/Vercel for the next step, or should I proceed with local files?"
- "What is the maximum acceptable page weight and target device class?"

