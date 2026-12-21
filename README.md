# Portfolio

Personal portfolio site with a terminal / process-monitor visual theme.

## Features

- Boot-log style animated hero, custom cursor, particle background
- Command palette (`⌘K` / `Ctrl+K`) for quick navigation
- Project, experience, testimonials, tech stack, and pipeline-diagram sections
- Inline PDF resume viewer at `/resume`
- SEO metadata, JSON-LD, sitemap, and robots.txt

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [react-pdf](https://github.com/wojtekmaj/react-pdf) for the resume viewer

## Project Structure

```
app/          Routes, layout, metadata, sitemap, robots
components/   UI components
lib/data.ts   Site content — profile, projects, experience, stack, etc.
public/       Static assets (favicon, resume PDF)
```

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing Content

All copy — profile, projects, experience, testimonials, stack, and pipeline —
lives in `lib/data.ts`. Edit that file; no other changes are needed for
content updates.

## Environment Variables

None required.

## Commands

```bash
npm run dev      # start dev server
npm run lint     # run ESLint
npm run build    # production build
npm run start    # serve the production build
```

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import it in [Vercel](https://vercel.com/new) — the Next.js framework
   preset is auto-detected.
3. Deploy. No environment variables are needed.
4. Update `siteUrl` in `lib/data.ts` to the final production domain (used
   for metadata, JSON-LD, sitemap, and robots.txt).

## Support the Project

If you enjoy this project, consider supporting its continued development.

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-EA4AAA?style=for-the-badge&logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Wydoinn)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://www.buymeacoffee.com/wydoinn)
