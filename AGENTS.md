# Log Diária Project Guide

## Project Overview

This repository contains a single-page marketing website for Log Diária, a Brazilian logistics staffing service. The site focuses on converting operations managers into WhatsApp leads by explaining the staffing model, service benefits, supported segments, and response process.

## Technology

- TanStack Start with React 19 and file-based routing
- TypeScript with strict and unused-code checks
- Tailwind CSS 4 loading a custom global design system
- Lucide React for interface icons
- Netlify deployment through the TanStack Start Vite plugin

## Key Directories

- `src/routes/` contains the root document and page routes.
- `src/routes/index.tsx` contains the complete landing page, content data, and lightweight UI state.
- `src/styles.css` contains global tokens, responsive layouts, animation, and component styles.
- `public/images/` contains the brand mark and logistics photography used by the page.
- `.netlify/` contains platform-generated context and completion notes; it is not application source.

## Architecture

The public experience is intentionally implemented as one route with anchored sections. Content arrays near the top of `src/routes/index.tsx` drive repeated cards, process steps, comparisons, sectors, and FAQ items. The page has no backend or persistent data because all content is informational and calls to action open WhatsApp directly.

## Conventions

- Use PascalCase for React components and camelCase for local data and functions.
- Keep repeated marketing content in typed arrays rather than duplicating JSX.
- Use semantic sections, headings, links, buttons, and accessible state attributes.
- Add new visual tokens to `:root` in `src/styles.css` and reuse them throughout the stylesheet.
- Preserve responsive behavior at the existing `980px` and `650px` breakpoints.
- Respect reduced-motion preferences for any new animation.
- Keep phone numbers and WhatsApp URLs centralized in `src/routes/index.tsx`.

## Non-Obvious Decisions

- The reference site's photography and logo are stored locally to avoid runtime dependency on the source deployment.
- Google Fonts are loaded through CSS to match the Poppins and DM Sans typography used by the visual reference.
- The comparison table scrolls horizontally on narrow screens instead of compressing important text.
- FAQ content uses a CSS grid-row transition so the interaction remains dependency-free.

## Local Development

Install dependencies with `pnpm install`, then run `pnpm dev`. Netlify emulation is available with `netlify dev --port 8889` when platform behavior is needed.
