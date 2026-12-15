# levitas design system

One system for every page: homepage, /platform, /ambient, /compare,
pricing, FAQ, and legal. Sections may change layout; tokens do not.

## 01 Color

Mint paper canvas, teal-tinted ink, one teal accent used sparingly
(never more than ~10% of any screen). One deep-teal panel per long page.

- bg: #f2f7f5 · surface: #ffffff · raised: #e9f2ef
- ink: #0b2422 · muted: #3f5f5a · faint: #7d9b96
- line: rgba(6,61,55,.14) · line-strong: rgba(6,61,55,.3)
- accent: #0f766e (hover #115e59, bright #14b8a6 for fills/glows only)
- deep ground: #042f2e (intent panel, pilot, footer)

## 02 Typography

- Display: Atkinson Hyperlegible Next, 600, tracking -0.028em
- Serif italic accents only inside display headlines (Newsreader italic, teal)
- Mono labels: IBM Plex Mono, uppercase, 0.2em tracking, 0.72rem (kickers)
- Scale: h1 clamp(2.6rem, 5vw, 4.25rem) · hero h1 up to 5rem ·
  h2 clamp(1.7rem, 3vw, 2.4rem) · h3 1.2rem · body 1.06rem/1.55 ·
  lead 1.125rem · prose measure 65ch

## 03 Spacing

8px base. Sections breathe at 72px vertical; doc pages 48px top.
Card padding 20–24px. Gaps: 14px grids, 28px doc rhythm.
Prefer larger for vertical rhythm, smaller for inline gaps.

## 04 Layout

Container min(1120px, 100% - 48px). Grids: 3-col features,
4-col teasers/stats, 5-col pipeline rail (stacks under 980px).
Doc prose max-width 42rem; wide blocks 64rem. Sticky blur nav,
same items and current-page state on every route.

## 05 Components

- Buttons: pill, clay fill or hairline outline, darken on hover, press = scale .98
- Cards: frosted white, 16px radius, hairline border, lift + soft
  shadow on hover; linked cards reveal a clay arrow
- Chips: mono uppercase pills for intents, sources, personas
- Tables: sticky header and first column, highlighted Ambient column
- Panels: one dark contrast panel per long page, maximum

## 06 Motion

Reveal on scroll: fade + 28px rise, 800ms cubic-bezier(.22,1,.36,1),
staggered 90ms steps. Hover transitions 250–350ms. Page loads rise
in 700ms staggered. Everything disabled under prefers-reduced-motion.

## 07 Voice

Plain, clinical, specific. One idea per block. No superlatives,
no invented metrics, no competitor claims that cannot be verified
in a pilot. Numbers only when they are the product's published
price or a named public source.

## 08 Brand

Logo: trace mark + wordmark, clay trace on paper. Accent gradients
only as headline text or thin hairlines — never full-bleed purple
gradients, never accent backgrounds behind body text.

## 09 Anti-patterns

Forbidden: uniform card grids for every section; walls of prose;
corpus-size statistics; emoji icons; bouncy easings; more than one
accent hue per screen; repeating the same content on two pages.
Each topic has exactly one home page; other pages link to it.
