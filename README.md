# Harshit Deora Portfolio

A premium dark-themed portfolio built with Next.js 15, TypeScript, TailwindCSS, shadcn-style primitives, Framer Motion, Lucide Icons, and Lenis smooth scrolling.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Structure

- `app/` contains App Router pages, metadata, OpenGraph image generation, robots, and sitemap.
- `components/` contains reusable UI primitives and portfolio sections.
- `lib/site-data.ts` centralizes content, links, projects, skills, and experience.
- `public/resumefinal2.pdf` powers the resume download action.

## Deployment

Deploy on Vercel:

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Keep the default Next.js settings.
4. Set the production domain and update `siteConfig.url` in `lib/site-data.ts`.

## Notes

- Dark mode is the default and the theme toggle is included.
- SEO metadata, OpenGraph output, `robots.ts`, and `sitemap.ts` are configured.
- The contact form is intentionally local-only until connected to a mail or API endpoint.
