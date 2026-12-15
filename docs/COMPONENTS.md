# Component guide

## Layout components

| Component | Location | Responsibility |
|---|---|---|
| `Header` | `src/components/layout/Header.tsx` | Desktop/mobile navigation and active-section tracking |
| `Footer` | `src/components/layout/Footer.tsx` | Site footer |
| `CinematicIntro` | `src/components/layout/CinematicIntro.tsx` | Intro overlay and hero reveal callback |
| `NotFound` | `src/components/layout/NotFound.tsx` | Custom not-found view |
| `BackToTop` | `src/components/ui/BackToTop.tsx` | Floating return-to-top control |

## Visual and UI components

| Component | Location | Responsibility |
|---|---|---|
| `SwarmCursor` | `src/components/ui/SwarmCursor.jsx` | Decorative pointer/particle effect |
| `BlackHole` | `src/components/ui/BlackHole.tsx` | Canvas-based background visual, lazy-loaded by the app |
| `PixelTransition` | `src/components/ui/PixelTransition.jsx` | Pixel transition effect |
| `ScrollStack` / `ScrollStackItem` | `src/components/ui/ScrollStack.tsx` | Reusable sticky scroll-stack implementation |
| `TechIcon` | `src/components/ui/TechIcons.tsx` | Technology icon rendering |
| `GithubIcon` and social icons | `src/components/ui/Icons.tsx` | Reusable brand icon components |

Barrel exports for UI components are in `src/components/ui/index.ts`; layout exports are in `src/components/layout/index.ts`.

## Work & Recognition stacked cards

The selected project cards are rendered in `src/sections/WorkAndRecognition.tsx`. Each card is a Motion article with sticky positioning at a common top offset and an increasing z-index based on its order. This causes each subsequent project card to slide over the preceding card during page scroll.

This implementation is separate from the reusable `ScrollStack` component. If changing the project card structure, preserve the sticky positioning, stacking order, opaque card background, and enough vertical spacing for the overlap to be visible. Check the effect at desktop and mobile widths.

## Reduced motion

The app intro and Motion-based reveal transitions account for the user's reduced-motion preference. The reusable ScrollStack also includes a reduced-motion CSS fallback. When adding or changing effects, make sure content remains readable and reachable without animation.
