<div align="center">

<h1>OM JOSHI</h1>

<p><code>B.TECH INFORMATION TECHNOLOGY</code> &nbsp;·&nbsp; <code>SOFTWARE DEVELOPMENT</code> &nbsp;·&nbsp; <code>ENGINEERING</code></p>

<p><a href="https://om.runs-on.dev/">PORTFOLIO ↗</a> &nbsp; / &nbsp; <a href="https://github.com/omjoshi-2307">GITHUB ↗</a> &nbsp; / &nbsp; <a href="https://www.linkedin.com/in/0m-joshi2307/">LINKEDIN ↗</a></p>

<p><sub>LEARN → BUILD → REFINE</sub></p>

</div>

---

<p align="right"><code>00 / THE REPOSITORY</code></p>

This repository contains the source code for my personal portfolio — a considered space for selected work, technical interests, contributions, and ways to connect.

The portfolio follows an editorial, monochrome visual direction: a black canvas, restrained typography, fine borders, deliberate spacing, and subtle motion. The experience is responsive and built with accessibility in mind.

<p align="center"><a href="https://om.runs-on.dev/"><strong>om.runs-on.dev ↗</strong></a></p>

---

<p align="right"><code>01 / SELECTED WORK</code></p>

## Projects

<table>
  <tr>
    <td width="56">
      <code>01</code>
    </td>
    <td>
      <strong><a href="https://github.com/omjoshi-2307/AssetLoop">ASSETLOOP ↗</a></strong><br/>
      <sub>SOLE DEVELOPER · ABCNMIET PROMPTWARS</sub><br/><br/>
      A platform concept for businesses and event organisers to rent, resell, and reuse underutilised assets.<br/><br/>
      <sub>React · TypeScript · Supabase · PostgreSQL · Vercel Functions</sub><br/>
      <a href="https://assetloop-platform.vercel.app/">LIVE DEMO ↗</a>
    </td>
  </tr>
  <tr>
    <td><code>02</code></td>
    <td>
      <strong><a href="https://github.com/Khushal-93/SureD">SURED ↗</a></strong><br/>
      <sub>FRONTEND DEVELOPER & CONTRIBUTOR · TEAM OBSCURA</sub><br/><br/>
      A rental security-deposit escrow concept using confirmation-based workflows for deposit release and refunds. Built as part of the 21-Day Stellar Builder Sprint.<br/><br/>
      <sub>React · TypeScript · Node.js · MongoDB · Stellar · Soroban</sub><br/>
      <a href="https://sure-d.vercel.app/">LIVE DEMO ↗</a>
    </td>
  </tr>
  <tr>
    <td><code>03</code></td>
    <td>
      <strong><a href="https://github.com/omjoshi-2307/Jal-Sanchaee-Navachar">JAL-SANCHAEE-NAVACHAR ↗</a></strong><br/>
      <sub>TEAM LEAD · TEAM LUMINA · AISSMS TECHATHON 3.0</sub><br/><br/>
      A smart irrigation and water-management platform exploring how field details and weather context can inform irrigation planning.<br/><br/>
      <sub>React · TypeScript · Node.js · Firebase · Firestore</sub><br/>
      <a href="https://jal-sanchaee-navachar-web.vercel.app/">LIVE DEMO ↗</a>
    </td>
  </tr>
</table>

<sub>Project roles describe my own contribution. Collaborative work and team outcomes are kept distinct from individual achievements.</sub>

---

<p align="right"><code>02 / THE TOOLKIT</code></p>

## Technology

<table>
  <tr>
    <td width="150"><sub>FRONTEND</sub></td>
    <td>React 19 · TypeScript · Vite 8 · Tailwind CSS 3 · Motion for React · Lucide React · Three.js</td>
  </tr>
  <tr>
    <td><sub>QUALITY</sub></td>
    <td>TypeScript · ESLint · Playwright · axe-core · Lighthouse CI</td>
  </tr>
  <tr>
    <td><sub>WORKFLOW</sub></td>
    <td>npm · Git · GitHub · GitHub Actions</td>
  </tr>
</table>

Exact dependency versions and available scripts are maintained in <a href="./package.json">package.json</a>.

---

<p align="right"><code>03 / LOCAL DEVELOPMENT</code></p>

## Run the project

**Requirements**

- Node.js 24+
- npm

**Setup**

```bash
git clone https://github.com/omjoshi-2307/Portfolio2307.git
cd Portfolio2307
npm ci
npm run dev
```

Vite prints the local development URL in the terminal (normally `http://localhost:5173/`).

**Available commands**

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build the production app |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Apply available ESLint fixes |

---

<p align="right"><code>04 / QUALITY & ACCESSIBILITY</code></p>

## Checks

GitHub Actions runs the repository's quality workflows:

- **Accessibility:** production build and Playwright/axe checks for the homepage, custom not-found page, and mobile navigation. The checks target WCAG 2.1 A/AA and block critical or serious violations.
- **Lighthouse:** mobile and desktop audits of the deployed portfolio.

See the <a href="./docs/DEVELOPMENT.md">development guide</a> for workflow details and validation expectations.

---

<p align="right"><code>05 / REPOSITORY MAP</code></p>

## Structure

```text
.
├── .github/workflows/   # Accessibility and Lighthouse CI
├── docs/                # Project and engineering documentation
├── public/              # Static public assets
├── src/
│   ├── components/      # Layout, UI and illustration components
│   ├── sections/        # Portfolio sections
│   ├── styles/          # Global CSS and design tokens
│   ├── assets/          # Imported assets
│   ├── hooks/
│   ├── lib/
│   └── App.tsx
├── tests/               # Playwright accessibility tests
├── index.html
└── package.json
```

**Documentation**

| Document | Coverage |
|---|---|
| [Index](./docs/README.md) | Documentation overview |
| [Architecture](./docs/ARCHITECTURE.md) | Application architecture and runtime |
| [Structure](./docs/STRUCTURE.md) | Directory map and placement conventions |
| [Development](./docs/DEVELOPMENT.md) | Setup, scripts, checks and workflow |
| [Design system](./docs/DESIGN-SYSTEM.md) | Visual language, tokens, typography and motion |
| [Components](./docs/COMPONENTS.md) | Component responsibilities and behaviour |
| [Content](./docs/CONTENT.md) | Portfolio content and factual conventions |

---

<p align="right"><code>06 / DESIGN PRINCIPLES</code></p>

## A few principles

- Keep the editorial monochrome identity consistent.
- Prefer clear hierarchy, considered spacing, and restrained visual effects.
- Preserve responsive layouts and visible keyboard focus.
- Respect reduced-motion preferences.
- Keep project roles, contributions, and event outcomes accurate.
- Update documentation alongside meaningful implementation changes.

---

<div align="center">

<p><code>07 / CONNECT</code></p>

<strong>LET'S BUILD SOMETHING MEANINGFUL.</strong>

<p>
  <a href="https://om.runs-on.dev/">PORTFOLIO</a> &nbsp;·&nbsp;
  <a href="https://github.com/omjoshi-2307">GITHUB</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/0m-joshi2307/">LINKEDIN</a> &nbsp;·&nbsp;
  <a href="mailto:omjoshi2307@gmail.com">EMAIL</a>
</p>

<sub>BUILT WITH CURIOSITY · REFINED THROUGH ITERATION</sub><br/>
<sub>© 2026 OM JOSHI</sub>

</div>
