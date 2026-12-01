# Sachin Kaushik — Portfolio

Personal portfolio of **Sachin Kaushik**, full-stack & AI engineer: freelance and company projects, experience, testimonials, tech stack and a contact form.

Built with **Next.js 16 (App Router)**, **React 19** and **TypeScript**, styled with hand-written CSS (no UI framework). The site is exported as **static HTML** (`output: "export"`), so it can be hosted on any static host.

## Run locally

Requires **Node.js 20.9+**.

```bash
npm install
npm run dev          # http://localhost:3000
```

> If `npm run dev` fails with "OS file watch limit reached", run:
> `WATCHPACK_POLLING=true npx next dev --webpack`

## Build

```bash
npm run typecheck    # TypeScript check
npm run build        # static site → ./out
npm start            # preview ./out locally
```

## Editing content

All text lives in **`src/data/content.ts`** — no component changes needed:

| What | Where in `content.ts` |
| --- | --- |
| Name, headline, intro, email, socials | `profile` |
| Projects (company & freelance) | `projects` |
| Experience & education | `experience`, `freelanceRole`, `education`, `schooling` |
| Testimonials (incl. LinkedIn links) | `testimonials` |
| Tech stack (orbit) | `skills` |
| "How I work" | `about`, `principles` |

Project screenshots are in `public/projects/`. The favicon is `src/app/icon.svg`.

## Project structure

```
src/
  app/          layout, page, global styles, favicon
  components/   sections (projects, journey, skills orbit, contact, footer…)
  data/         content.ts — all site content
public/projects project screenshots
```

## Deploy

The site is a static export, so any static host works. Recommended: **Vercel**.

1. Import this repository at https://vercel.com/new
2. Framework preset: **Next.js** (defaults are fine — no environment variables needed)
3. Deploy. Every push to `main` redeploys automatically.
