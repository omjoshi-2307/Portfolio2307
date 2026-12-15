# Architecture

## Overview

The portfolio is a single-page React application built with React 19, TypeScript, and Vite. It is served as a static frontend; this repository does not contain an application API, database integration, or authentication layer.

- **Entry point:** `index.html` loads `src/main.tsx`.
- **Bootstrap:** `src/main.tsx` mounts `App` inside React `StrictMode` and imports the global stylesheet.
- **Application shell:** `src/App.tsx` composes the page, controls the cinematic intro, lazy-loads the Black Hole visual, and handles the custom not-found view.
- **Page sections:** `src/sections/` contains the Home, About, Skills, Work & Recognition, and Contact sections.
- **Shared UI:** `src/components/` contains layout, visual, and reusable interface components.

## Runtime composition

```text
index.html
└── src/main.tsx
    └── App
        ├── CinematicIntro (conditional overlay)
        ├── SwarmCursor (page-level visual wrapper)
        ├── Header
        ├── main#main-content
        │   ├── Hero
        │   ├── About
        │   ├── Skills
        │   ├── WorkAndRecognition
        │   └── Contact
        ├── Footer
        ├── BlackHole (lazy-loaded near the contact/footer region)
        └── BackToTop
```

The custom not-found component is rendered when the browser pathname is not `/`.

## Section responsibilities

| Section | Responsibility |
|---|---|
| `Hero` | Landing presentation and intro completion hand-off |
| `About` | Short introduction and working principles |
| `Skills` | Technologies used and areas currently being explored |
| `WorkAndRecognition` | Selected project cards and community activities |
| `Contact` | Email contact and external profile links |

Section exports are collected in `src/sections/index.ts`.

## Motion and scroll behaviour

- Motion for React powers section/card reveal transitions and honours the reduced-motion preference where implemented.
- The project cards in `WorkAndRecognition` use sticky positioning with a shared top offset and increasing stacking order. As the page scrolls, later cards overlap earlier cards to create the stacked-card presentation.
- The repository also contains a reusable `ScrollStack` component under `src/components/ui/`. The current Work & Recognition cards use their own sticky layout; they are not currently composed with `ScrollStack`.
- The cinematic intro is skipped when `prefers-reduced-motion: reduce` is active.
- The Black Hole visual is lazy-loaded and only requested when its observer region approaches the viewport.

## Styling

Global Tailwind layers and base rules live in `src/styles/globals.css`; CSS custom properties live in `src/styles/tokens.css`. Tailwind utility extensions and font-family aliases are configured in `tailwind.config.js`.

## Routing and hosting

The app currently presents one public route (`/`) and a custom not-found experience for other paths. Vercel is the production hosting platform associated with the public domain `https://om.runs-on.dev/`. Hosting configuration is managed outside the source files shown in this repository; do not assume untracked deployment settings are defined here.
