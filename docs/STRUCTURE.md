# Repository structure

The repository is organised by application responsibility rather than by page-specific feature bundles.

```text
.
├── .github/
│   └── workflows/          # CI workflows: accessibility and Lighthouse
├── docs/                   # Maintained project documentation
├── public/                 # Static files served from the site root
│   ├── fonts/              # Font asset notes
│   ├── favicon.svg
│   ├── icons.svg
│   ├── om-joshi-marathi-logo.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/             # Imported images and local assets
│   │   └── fonts/          # Font asset notes
│   ├── components/
│   │   ├── illustrations/  # Project and concept diagrams
│   │   ├── layout/         # Header, footer, intro, and not-found UI
│   │   └── ui/             # Reusable visual and interface components
│   ├── hooks/              # Shared React hooks (barrel currently)
│   ├── lib/                # Shared utility functions
│   ├── sections/           # Top-level portfolio page sections
│   ├── styles/             # Global styles and design tokens
│   ├── types/              # Shared TypeScript declarations
│   ├── App.tsx
│   └── main.tsx
├── tests/                  # Playwright browser/accessibility tests
├── documents/              # Existing source photo retained from the repo
├── index.html              # HTML shell, SEO metadata, and font loading
├── package.json            # Scripts and direct dependencies
├── package-lock.json       # Locked dependency graph
├── playwright.config.mjs   # Browser test configuration
├── vite.config.ts          # Vite and @ alias configuration
├── tailwind.config.js      # Tailwind theme extensions
├── postcss.config.js       # PostCSS plugins
├── eslint.config.js        # ESLint configuration
└── tsconfig*.json          # TypeScript project configuration
```

## Placement conventions

- Add page-level content as a section in `src/sections/`; export it through the section barrel when it belongs in the main page composition.
- Add reusable layout primitives to `src/components/layout/`.
- Add reusable controls, effects, and visual primitives to `src/components/ui/`; keep their styles beside the component when styles are component-specific.
- Keep diagrams and project-specific explanatory visuals in `src/components/illustrations/`.
- Keep global design tokens and site-wide rules in `src/styles/`.
- Put technical documentation in `docs/`, not in the legacy `documents/` media folder.
- Put browser-level tests in `tests/`; name files with the `.spec.mjs` suffix to match the current Playwright configuration.

## Asset note

The repository currently contains a source image under `documents/photo.jpeg` and image assets under `src/assets/`. The source image and imported asset are retained as-is; do not remove or relocate them without checking import paths and confirming which copy is canonical.
