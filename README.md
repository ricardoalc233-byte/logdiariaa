# Log Diária

A responsive marketing website for Log Diária, a logistics staffing service that supplies qualified teams for loading, unloading, sorting, and operational support. The experience is designed to explain the service clearly and route urgent staffing requests to WhatsApp.

## Technology

- TanStack Start and TanStack Router
- React 19 and TypeScript
- Tailwind CSS 4 with custom global styling
- Lucide React icons
- Netlify deployment integration

## Features

- Responsive landing page with sticky navigation and mobile menu
- Service benefits, operational risks, staffing process, and comparison sections
- Logistics segment cards and customer testimonial
- Interactive FAQ accordion
- Direct WhatsApp calls to action throughout the page
- Accessible focus, reduced-motion, and mobile behaviors

## Run Locally

```bash
pnpm install
pnpm dev
```

The local Vite server uses the port configured by the project. For Netlify platform emulation, run:

```bash
netlify dev --port 8889
```

## Project Structure

- `src/routes/index.tsx` — landing page content and interactions
- `src/routes/__root.tsx` — document language and SEO metadata
- `src/styles.css` — visual system and responsive styling
- `public/images/` — local brand and photography assets
