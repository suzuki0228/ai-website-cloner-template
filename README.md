# SiteForge AI

Reconstruct any website as a modern Next.js app — AI-driven design extraction, component specification, and parallel rebuilds.

> Based on [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) by JCodesMore (MIT).

## What It Does

Give SiteForge a URL and it will:

1. **Reconnaissance** — screenshot every page state, extract design tokens (colors, fonts, spacing), and catalog interaction patterns
2. **Foundation** — set up fonts, globals.css tokens, TypeScript interfaces, and download all assets
3. **Component Specs** — generate detailed specification files with exact computed CSS, DOM structure, states, and responsive breakpoints
4. **Parallel Build** — dispatch isolated builder agents in git worktrees, one per section, building concurrently
5. **Assembly & QA** — merge worktrees, wire up the page, and run a visual diff against the original

Each builder receives `getComputedStyle()` values, interaction models, multi-state content, and asset paths — no guessing involved.

## Quick Start

```bash
git clone https://github.com/suzuki0228/ai-website-cloner-template.git siteforge
cd siteforge
npm install
```

Start your AI agent (Claude Code recommended):

```bash
claude --chrome
```

Run the skill:

```
/clone-website <target-url>
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, React 19, TypeScript strict) |
| UI | shadcn/ui (Radix + Tailwind CSS v4) |
| Design Tokens | oklch color space |
| Icons | Lucide React (replaced by extracted SVGs during rebuild) |
| Deploy | Vercel / Docker |

## Commands

```bash
npm run dev        # Dev server
npm run build      # Production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
npm run check      # lint + typecheck + build
```

## Project Structure

```
src/
  app/              # Next.js routes
  components/       # React components
    ui/             # shadcn/ui primitives
    icons.tsx       # Extracted SVG icons
  lib/utils.ts      # cn() utility
  types/            # TypeScript interfaces
  hooks/            # Custom React hooks
public/
  images/           # Downloaded images
  videos/           # Downloaded videos
  seo/              # Favicons, OG images
docs/
  research/         # Extraction output & component specs
  design-references/ # Screenshots
AGENTS.md           # Agent instructions (source of truth)
```

## Use Cases

- **Platform migration** — move a site you own from WordPress/Webflow into a modern Next.js codebase
- **Lost source recovery** — the site is live but the repo is gone or the stack is outdated
- **Learning** — deconstruct production layouts, animations, and responsive patterns

## Not Intended For

- Phishing, impersonation, or any illegal activity
- Passing off someone else's design as your own
- Violating a site's terms of service

## License

MIT — see [LICENSE](LICENSE).

Original template by [JCodesMore](https://github.com/JCodesMore/ai-website-cloner-template).
