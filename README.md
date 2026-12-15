<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=180&section=header&text=OM%20JOSHI&fontSize=56&fontColor=ffffff&fontAlignY=38&desc=BUILDING%20WITH%20CURIOSITY&descAlignY=60&descSize=14&color=0:09090b,50:27272a,100:52525b" width="100%" alt="Om Joshi portfolio header" />

<a href="https://om.runs-on.dev/">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=16&duration=2800&pause=900&color=A1A1AA&center=true&vCenter=true&width=620&lines=INFORMATION+TECHNOLOGY+STUDENT;SOFTWARE+DEVELOPMENT+%C2%B7+ENGINEERING;LEARN+%E2%86%92+BUILD+%E2%86%92+REFINE" alt="Animated introduction" />
</a>

[![Portfolio](https://img.shields.io/badge/PORTFOLIO-09090b?style=for-the-badge&logo=vercel&logoColor=white)](https://om.runs-on.dev/)
[![GitHub](https://img.shields.io/badge/GITHUB-09090b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/omjoshi-2307)
[![LinkedIn](https://img.shields.io/badge/LINKEDIN-09090b?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/0m-joshi2307/)

</div>

---

## About

I'm **Om Joshi**, a B.Tech Information Technology student exploring software development, engineering practices, and emerging technologies. This repository contains the source code for my personal portfolio.

The site presents selected projects, my contributions, technical interests, and ways to connect. Its visual direction is editorial and monochrome, with responsive layouts, motion details, and accessibility-conscious interactions.

**Live website:** [om.runs-on.dev](https://om.runs-on.dev/)

## Featured work

| Project | Role | What it is |
|---|---|---|
| [AssetLoop](https://github.com/omjoshi-2307/AssetLoop) | Sole Developer | Asset rental, resale, and reuse platform concept for businesses and event organisers. [Live demo](https://assetloop-platform.vercel.app/) |
| [SureD](https://github.com/Khushal-93/SureD) | Frontend Developer & Contributor | Stellar/Soroban-based rental security-deposit escrow concept, built with Team Obscura. [Live demo](https://sure-d.vercel.app/) |
| [Jal-Sanchaee-Navachar](https://github.com/omjoshi-2307/Jal-Sanchaee-Navachar) | Team Lead | Smart irrigation and water-management platform developed with Team Lumina. [Live demo](https://jal-sanchaee-navachar-web.vercel.app/) |

Project roles describe my contribution; team outcomes and collaborative work are not presented as individual achievements.

## Technology

**Application**
- React 19 · TypeScript · Vite 8
- Tailwind CSS 3 · CSS custom properties
- Motion for React · Lucide React
- Three.js

**Tooling and quality**
- npm · ESLint · TypeScript
- Playwright · axe-core (installed temporarily in CI)
- GitHub Actions · Lighthouse CI

Exact dependency ranges and scripts are maintained in [package.json](./package.json).

## Run locally

### Requirements
- Node.js 24+
- npm

### Setup

```bash
git clone https://github.com/omjoshi-2307/Portfolio2307.git
cd Portfolio2307
npm ci
npm run dev
```

Vite prints the local development URL in the terminal (normally `http://localhost:5173/`).

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build the production app |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Apply available ESLint fixes |

## Quality checks

GitHub Actions currently runs:

- **Accessibility checks:** production build plus Playwright/axe browser checks for the homepage, custom not-found page, and mobile navigation. The checks target WCAG 2.1 A/AA and block critical or serious violations.
- **Lighthouse audit:** mobile and desktop audits of the production portfolio URL.

See the [Development guide](./docs/DEVELOPMENT.md) for the exact workflow and local validation expectations.

## Repository map

```text
.
├── .github/workflows/   # Accessibility and Lighthouse CI
├── docs/                # Architecture, structure, design, content and dev docs
├── public/              # Static public assets
├── src/
│   ├── components/      # Layout, UI and illustration components
│   ├── sections/       # Hero, About, Skills, Work, Contact
│   ├── styles/         # Global CSS and design tokens
│   ├── assets/         # Imported assets
│   ├── hooks/
│   ├── lib/
│   └── App.tsx
├── tests/               # Playwright accessibility tests
├── index.html
└── package.json
```

### Documentation

The `docs/` directory is the technical documentation home:

- [Documentation index](./docs/README.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Repository structure](./docs/STRUCTURE.md)
- [Development guide](./docs/DEVELOPMENT.md)
- [Design system](./docs/DESIGN-SYSTEM.md)
- [Component guide](./docs/COMPONENTS.md)
- [Portfolio content inventory](./docs/CONTENT.md)

## Design and accessibility principles

- Keep the editorial monochrome design consistent across sections.
- Preserve responsive layouts and keyboard-visible focus.
- Respect reduced-motion preferences for motion-based experiences.
- Keep project roles, contributions, and event outcomes factually distinct.
- Update documentation alongside implementation changes.

## Connect

<div align="center">

[![Portfolio](https://img.shields.io/badge/WEBSITE-18181b?style=for-the-badge&logo=vercel&logoColor=white)](https://om.runs-on.dev/)
[![GitHub](https://img.shields.io/badge/GITHUB-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/omjoshi-2307)
[![LinkedIn](https://img.shields.io/badge/LINKEDIN-18181b?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/0m-joshi2307/)
[![Email](https://img.shields.io/badge/EMAIL-18181b?style=for-the-badge&logo=gmail&logoColor=white)](mailto:omjoshi2307@gmail.com)

<br/>

<sub>Built with curiosity · Refined through iteration · © 2026 Om Joshi</sub>

</div>
