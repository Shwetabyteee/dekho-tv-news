# Design Brief

## Direction

**Dekho TV News** — Premium Indian digital news portal with dark editorial aesthetic combining newspaper authority and modern digital refinement.

## Tone

Bold, authoritative, editorial. Serif + sans-serif typography hierarchy commands attention while deep navy background with fiery red accents signals urgency and credibility.

## Differentiation

Asymmetric featured story grid (1 large left, 2 stacked right) with continuous marquee ticker and pulsing red LIVE indicators create a dynamic editorial experience that mirrors live broadcast urgency.

## Color Palette

| Token      | OKLCH           | Role                                  |
| ---------- | --------------- | ------------------------------------- |
| background | 0.075 0.01 310  | Deep ink navy — primary surface       |
| foreground | 0.95 0.02 60    | Off-white — main text on dark         |
| card       | 0.125 0.01 310  | Lifted surface — content containers   |
| primary    | 0.55 0.25 20    | Fiery red — BREAKING/LIVE badges      |
| accent     | 0.65 0.15 80    | Gold — featured highlights            |
| muted      | 0.16 0.01 310   | Subtle surface — secondary areas      |

## Typography

- Display: **Fraunces** (serif) — Headlines, article titles, bylines. Weights: 400, 700. Size: 48px (hero), 32px (h2), 24px (h3).
- Body: **DM Sans** (sans-serif) — Body text, timestamps, descriptions. Regular 400, medium 500. Size: 16px (body), 14px (label), 12px (caption).
- Scale: Hero 3xl, h2 2xl, h3 xl, body md, label sm

## Elevation & Depth

Four-layer depth system: background (darkest), muted cards (secondary), elevated cards (primary content), hover lifted state (interactive feedback) using box-shadow with 0.3 alpha opacity for consistent depth perception.

## Structural Zones

| Zone     | Background    | Border            | Notes                                    |
| -------- | ------------- | ----------------- | ---------------------------------------- |
| Header   | card/0.125    | border-b          | Sticky navigation with logo, sections    |
| Hero     | background    | —                 | Full-width featured story with overlay   |
| Content  | background    | —                 | Alternating muted/background sections    |
| Featured | card/0.125    | border-border     | 3-col asymmetric grid, card-lift on hov  |
| Footer   | muted/0.16    | border-t          | Grounded, lower visual weight            |

## Spacing & Rhythm

Grid-based: 4px micro unit, 16px section padding, 24px between major sections. Card gaps: 12px. Consistent horizontal padding: 24px (mobile), 32px (tablet), 40px (desktop). Breathing room between featured + marquee + category sections maintains visual rhythm and reduces cognitive load.

## Component Patterns

- **Buttons:** Rounded-md (10px), primary/accent colors with full opacity, hover scale 1.05 + shadow-elevated, 3px padding.
- **Cards:** Rounded-lg (10px), bg-card with border-border, shadow-card, card-lift on hover (scale-105 + shadow-lg).
- **Badges:** Rounded-md, primary or accent bg with semantic foreground, uppercase text-xs, padding 8px 12px.
- **Marquee:** Overflow-hidden, muted-bg/20, border-y, continuous scroll animation 30s linear, pause on hover.

## Motion

- **Entrance:** Fade-in + subtle slide-up 300ms on page load (cards, sections).
- **Hover:** Card lift (scale-105) + shadow-elevated, 300ms smooth cubic-bezier.
- **Decorative:** Pulsing red dot on LIVE badge (2s pulse-live), marquee ticker continuous scroll (30s), breaking news badge glow.

## Constraints

- Mobile-first responsive: 320px (mobile), 768px (tablet), 1024px (desktop) breakpoints.
- No arbitrary color values — all colors via semantic tokens (primary, accent, destructive).
- Dark mode forced — no light mode toggle.
- Font loading: Fraunces (serif) via @font-face, DM Sans via @font-face, woff2 format for performance.

## Signature Detail

**Pulsing red LIVE indicator** — A subtle glow effect on the live broadcast badge (pulse-live 2s animation) immediately signals urgency and real-time content, differentiating editorial from standard news feeds and anchoring attention to broadcast sections.


