# Development guide

## Requirements

- Node.js 24 or newer is recommended. The GitHub Actions workflows currently use Node.js 24.
- npm (use the committed `package-lock.json` for reproducible installs).
- Git.

## Clone and install

```bash
git clone https://github.com/omjoshi-2307/Portfolio2307.git
cd Portfolio2307
npm ci
```

## Local commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript project builds and create the production bundle |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the repository |
| `npm run lint:fix` | Apply ESLint automatic fixes where available |

Vite prints the local development URL (normally `http://localhost:5173/`).

## Quality checks

Run the standard checks before proposing a change:

```bash
npm run lint
npm run build
```

The browser accessibility workflow additionally installs Playwright and axe as temporary CI-only packages, installs Chromium, builds the app, and runs `tests/accessibility.spec.mjs`. The browser suite checks the homepage, custom not-found page, and mobile navigation for critical/serious WCAG 2.1 AA issues and verifies that the mobile menu closes with Escape.

The Lighthouse workflow audits `https://om.runs-on.dev/` using the mobile and desktop configuration files. It waits for the production deployment to settle before running three Lighthouse passes per preset.

Playwright and axe are currently installed by the workflow with `--no-save`; they are not declared as direct project dependencies or npm scripts in `package.json`.

## Change workflow

1. Start from an up-to-date `main`.
2. Create a focused branch for one coherent change.
3. Keep the existing editorial monochrome design and section hierarchy unless the task explicitly requests a redesign.
4. Preserve keyboard access, visible focus, semantic headings, and reduced-motion behaviour.
5. Update relevant documentation when architecture, scripts, structure, content, or interaction behaviour changes.
6. Run lint and production build; run the browser suite when changes affect UI, navigation, accessibility, or motion.
7. Review the diff for unrelated changes before opening a pull request.

## Content accuracy

Portfolio entries must distinguish personal contribution from team work. Do not describe proposed concepts as completed products, participation as an award, or a team outcome as an individual achievement. See [Content](./CONTENT.md).
