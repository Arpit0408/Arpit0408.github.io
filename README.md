# Arpit Paliwal — Portfolio

Personal bento-grid portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**.

## Overview

- **Bento Grid Layout:** Responsive 3-column bento layout with light and dark theme support (`next-themes`).
- **Projects Showcase:** Highlights production work at PrudentBit (**NoorMedicare**, **ImmuneFiles**, **Gmail Extension**) alongside full-stack **MERN** projects.
- **Medium Integration:** Automatically fetches and displays posts from Medium RSS (`src/data/blogs.ts`).
- **Resume & PDF Export:** Single-page HTML resume (`resume/resume.html`) compiled to `public/arpit.pdf`.
- **Custom 404 Page & SEO:** Theme-consistent `not-found.tsx`, OpenGraph metadata, `robots.ts`, and `sitemap.ts`.

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS v4, `lucide-react` icons, custom brand SVGs
- **Fonts & Theme:** Plus Jakarta Sans (`next/font/google`), dark/light mode toggle

## Project Structure

```text
├── public/                 # Static assets, resume PDF, and project screenshots
├── resume/                 # Single-page HTML resume source (resume.html)
├── github-profile/         # GitHub profile README, bio, and pinned repo drafts
├── socials/                # LinkedIn headline and X bio drafts
└── src/
    ├── app/                # App Router pages, layout, globals.css, 404, robots, sitemap
    ├── components/bento/   # Bento cards, theme toggle, footer, and brand icons
    └── data/               # Portfolio data, projects, blogs, GitHub, and tweets helpers
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. (Optional) Copy `.env.example` to `.env.local` and set `GITHUB_TOKEN` if you want higher GitHub API rate limits:

   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Lint and type-check:

   ```bash
   npx tsc --noEmit
   npm run lint
   ```

## Regenerating the Resume PDF

After editing `resume/resume.html`, regenerate `public/arpit.pdf` using headless Chrome:

```powershell
"C:/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --no-pdf-header-footer --print-to-pdf=public/arpit.pdf resume/resume.html
```

## Links

- **Portfolio:** [arpit0408.github.io](https://arpit0408.github.io/)
- **GitHub:** [github.com/Arpit0408](https://github.com/Arpit0408)
- **LinkedIn:** [linkedin.com/in/arpit-paliwal-47b660248](https://www.linkedin.com/in/arpit-paliwal-47b660248/)
- **Medium:** [medium.com/@paliwalarpit180](https://medium.com/@paliwalarpit180)
- **Email:** [paliwalarpit180@gmail.com](mailto:paliwalarpit180@gmail.com)
