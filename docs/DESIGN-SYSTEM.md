# Design system

## Visual direction

The site uses a restrained editorial monochrome identity: black page surfaces, white primary typography, muted grey supporting text, fine borders, uppercase technical labels, and serif display headings. The visual system should feel consistent across sections rather than turning each section into a separate visual theme.

## Colour tokens

Defined in `src/styles/tokens.css`:

| Token | Current value | Usage |
|---|---|---|
| `--color-bg` | `#000000` | Main page background |
| `--color-bg-near` | `#0A0A0A` | Near-black surfaces |
| `--color-surface` | `#111111` | Surface |
| `--color-surface-elevated` | `#1A1A1A` | Elevated surface |
| `--color-text-primary` | `#FFFFFF` | Primary text |
| `--color-text-secondary` | `#A3A3A3` | Supporting text |
| `--color-text-muted` | `#858585` | Metadata |
| `--color-border` | `#292929` | Dividers and borders |
| `--color-accent` | `#FF2A85` | Accent token |

Some components intentionally use direct neutral colour values to preserve the current design. Do not introduce a new palette without a deliberate design change.

## Typography

Loaded in `index.html` and mapped in `tailwind.config.js`:

- **Cormorant Garamond:** editorial headings and display typography.
- **Manrope:** interface and body text.
- **JetBrains Mono:** section indices, labels, metadata, and technical details.
- **Tiro Devanagari Marathi:** available for Marathi-script typography where needed.

## Layout and components

- Use thin neutral borders and generous section spacing.
- Use uppercase, tracked monospace labels for section numbering and metadata.
- Keep cards aligned in a consistent content hierarchy.
- Maintain responsive layouts using Tailwind breakpoints.
- Preserve the black page canvas and transparent section backgrounds where currently used.

## Motion

- Use Motion for React for controlled reveal transitions.
- Respect `prefers-reduced-motion`; avoid relying on motion to communicate essential information.
- The Work & Recognition project cards intentionally form a sticky overlapping stack while scrolling. Preserve their sticky top offset and stacking order when editing the card layout.
- Keep the cinematic intro and decorative visual effects non-blocking for the primary content.

## Accessibility baseline

- Maintain semantic landmarks and heading order.
- Keep the skip link and keyboard-visible focus styles.
- Interactive controls must have accessible names and usable touch targets.
- Ensure text remains legible against the dark surfaces.
- Verify reduced-motion behaviour and keyboard interaction when changing animations or navigation.
- Use the existing Playwright + axe checks as a regression baseline.
