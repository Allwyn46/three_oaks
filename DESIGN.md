---
name: Obsidian Neon
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1b1b'
  surface-container: '#1f1f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#ccc3d8'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#303030'
  outline: '#958da1'
  outline-variant: '#4a4455'
  surface-tint: '#d2bbff'
  primary: '#d2bbff'
  on-primary: '#3f008e'
  primary-container: '#7c3aed'
  on-primary-container: '#ede0ff'
  inverse-primary: '#732ee4'
  secondary: '#d3fbff'
  on-secondary: '#00363a'
  secondary-container: '#00eefc'
  on-secondary-container: '#00686f'
  tertiary: '#b9c8de'
  on-tertiary: '#233143'
  tertiary-container: '#59687b'
  on-tertiary-container: '#d8e7fe'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#eaddff'
  primary-fixed-dim: '#d2bbff'
  on-primary-fixed: '#25005a'
  on-primary-fixed-variant: '#5a00c6'
  secondary-fixed: '#7df4ff'
  secondary-fixed-dim: '#00dbe9'
  on-secondary-fixed: '#002022'
  on-secondary-fixed-variant: '#004f54'
  tertiary-fixed: '#d4e4fa'
  tertiary-fixed-dim: '#b9c8de'
  on-tertiary-fixed: '#0d1c2d'
  on-tertiary-fixed-variant: '#39485a'
  background: '#131313'
  on-background: '#e2e2e2'
  surface-variant: '#353535'
  surface-base: '#000000'
  surface-card: '#0d0d11'
  surface-card-elevated: '#13131a'
  surface-pricing-solid: '#111116'
  border-subtle: '#22222a'
  border-strong: '#32323e'
  text-primary: '#ffffff'
  text-muted: '#94a3b8'
  accent-glow-violet: rgba(124, 58, 237, 0.4)
  accent-glow-cyan: rgba(0, 240, 255, 0.4)
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 64px
    fontWeight: '800'
    lineHeight: 72px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 44px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  title-pricing:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 52px
    letterSpacing: -0.03em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-tablet: 2rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system embodies an uncompromising, high-precision aesthetic engineered for venture-backed startups and design-forward agencies. Its personality is technical, elite, commanding, and hyper-focused. By grounding the canvas in pitch black and introducing focused strokes of electric violet and vivid cyan, the UI avoids decorative fluff in favor of razor-sharp contrast, tactile digital interfaces, and cinematic clarity.

The visual style merges **Dark Mode Minimalism** with **Precision Neo-Brutalism**:
- **True Pitch Black (#000000)** canvas anchoring every viewport, eliminating ambient light leaks to preserve stark optical contrast.
- **Opaque Obsidian Architecture**: Containers refuse murky, washed-out transparency in key structural zones (e.g., pricing matrices), relying instead on solid obsidian tones, crisp 1px structural framing, and deliberate localized edge glows.
- **Electric Accent Calibration**: Saturated violet acts as the primary action core, counterbalanced by vibrant cyan for diagnostic badges, key metrics, and conversion signals.

## Colors

The color system enforces a zero-tolerance policy toward low-contrast muddiness on deep black.

- **Canvas & Surfaces**: The base canvas is `#000000`. Structural cards utilize `#0d0d11` and `#13131a`. For critical conversion zones like pricing tiers, the background is strictly `#111116`—an opaque obsidian slab that never permits background pass-through or color bleeding.
- **Structural Lines**: Borders use `#22222a` for standard framing and `#32323e` for hover states. Active cards or emphasized plans step up to `#7c3aed` or `#00f0ff`.
- **Text Hierarchy**: Headings and monetary values sit at `#ffffff` for optimal legibility. Body paragraphs and structural metadata utilize `#94a3b8`.
- **Accents**: Action states are powered by electric violet (`#7c3aed`). High-visibility state indicators, urgency pills, and secondary interactive elements deploy vivid cyan (`#00f0ff`).

## Typography

The type stack is driven exclusively by Plus Jakarta Sans to deliver geometric authority, clear vertical cadence, and razor-sharp digital readability against true black backdrops.

- **Weight Discipline**: Ultra-heavy weights (700–800) are reserved for numeric values, pricing tags, and high-impact headers to establish immediate dominance. Body narrative stays at weight 400 to let dense technical information breathe.
- **Letter Spacing**: Tight, negative letter tracking (`-0.03em` to `-0.015em`) is applied to headers and big figures to prevent the geometric letterforms from feeling disjointed across massive screens. Badges and micro labels adopt deliberate positive tracking (`+0.04em`) with uppercase transformation for instantaneous identification.
- **Responsive Adaptations**: Hero titles step down from 64px to 40px on mobile viewports; section headlines shift down from 44px to 32px to eliminate awkward single-word wrapping on 375px screens.

## Layout & Spacing

The layout philosophy centers on a 12-column responsive fluid grid pinned to a maximum content container width of 1280px.

- **Desktop (1024px+)**: 12 columns with 24px (`1.5rem`) gutters and 48px (`3rem`) lateral margins. Pricing tiers and core services divide cleanly into 3-column triplets (4 grid units each).
- **Tablet (768px - 1023px)**: 8 columns with 24px gutters and 32px (`2rem`) margins. Pricing stacks into a 2-up pattern with the flagship package spanning the full 8-column width underneath.
- **Mobile (< 768px)**: 4 columns with 16px (`1rem`) gutters and 20px (`1.25rem`) lateral margins. All cards, tiers, and portfolios reflow into a clean single-column vertical stack.
- **Vertical Spacing Scale**: Section gaps follow generous rhythmic modules (80px to 120px) to preserve high visual contrast against the `#000000` canvas and allow glowing borders and edge highlights room to breathe.

## Elevation & Depth

Depth in this design system is created via structural luminous containment and layered dark values rather than standard diffuse drop shadows, which are lost on pure black.

- **Base Floor**: The absolute background sits at `#000000` with zero elevation.
- **Layer 1 (Standard Containers)**: Formed with `#0d0d11`, delineated by a hairline 1px border of `#22222a`.
- **Layer 2 (Interactive & Hovered Containers)**: Elevated cards transition to `#13131a` accompanied by a border shift to `#32323e`. On hover, elements project an ambient border aura: `box-shadow: 0 0 24px -4px rgba(124, 58, 237, 0.15)`.
- **Layer 3 (Opaque Solid Pricing Blocks)**: Pricing elements do not use backdrop filters. They rest on an impenetrable solid base of `#111116` bordered by high-contrast strokes (`#32323e` or `#7c3aed`). The primary plan uses an electrical perimeter glow: `0 0 35px -5px rgba(124, 58, 237, 0.25)`.
- **Badges & Focal Highlights**: Glow badges use tight radial drops: `box-shadow: 0 0 12px 0px rgba(0, 240, 255, 0.3)`.

## Shapes

The design system uses deliberate, rounded geometry to offset the stark, aggressive contrast of pitch black and neon accents.

- **Cards & Primary Modules**: Main content cards, service matrices, and pricing modules use `rounded-xl` (1.5rem / 24px) for desktop and `rounded-lg` (1rem / 16px) for compact viewports.
- **Form Controls & Action Buttons**: Inputs, text areas, and standard CTAs adhere to `rounded` (0.5rem / 8px) or `rounded-lg` (0.75rem / 12px) to ensure crisp tactile framing.
- **Status Tags & Callout Badges**: Urgency tags, status pills, and project category tags are fully rounded pill shapes (`border-radius: 9999px`) to immediately separate metadata from rectangular card structures.
- **Hairlines**: All borders adhere to a strict 1px width to maintain engineered structural precision.

## Components

### Buttons
- **Primary Action (Electric Violet)**: Solid `#7c3aed` background, `#ffffff` text, weight 600, 12px horizontal padding, 24px vertical. Subtle box shadow: `0 0 20px rgba(124, 58, 237, 0.4)`. On hover, background shifts to `#6d28d9` with an expanded glow radius.
- **Secondary / Ghost Action**: Background is `#0d0d11` with a solid 1px `#22222a` border and `#ffffff` text. On hover, the border transitions to `#00f0ff` with an inner glow.
- **Urgent Callout CTA**: Uses vivid cyan (`#00f0ff`) fill with deep obsidian (`#000000`) bold typography for guaranteed contrast.

### Pricing Cards
- **Construction**: Strictly opaque `#111116` background; backdrop blur is disallowed to prevent text wash-out.
- **Borders & Tags**: Standard tiers use 1px `#22222a`. The highlighted tier uses a 1px `#7c3aed` border with a top gradient rim.
- **Price Tag Presentation**: Big numbers rendered in `#ffffff` at 48px (`title-pricing`), accompanied by non-transparent pill tags for billing cadences (e.g., `#1e1b4b` background with `#a78bfa` text and 1px `#4338ca` border).
- **Checklist Items**: Strict 8-row items featuring solid check icons tinted with `#00f0ff` or `#7c3aed`. Text is `#94a3b8` with key inclusions highlighted in `#ffffff`.

### Chips & Glow Badges
- **Status Badges**: Pill-shaped (`rounded-full`), padded with 6px vertical and 14px horizontal. Features a glowing 6px circular dot indicator.
- **Cyan Glow Badge**: Background is `#082f49` with 1px `#00f0ff` border, text is `#38bdf8`, paired with a pulsing cyan indicator for urgent announcements (e.g., "Spots are almost gone").
- **Category Chips**: `#13131a` fill, 1px `#22222a` border, text `#94a3b8`, transitions to `#ffffff` on hover.

### Form Inputs & Text Fields
- **Container**: Solid `#0d0d11` surface with a crisp 1px `#22222a` perimeter.
- **Text & Placeholder**: Value text sits at `#ffffff`; placeholder text is `#64748b`.
- **States**: Focused inputs lock border color to `#7c3aed` with `box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.25)`. Error states snap to `#ef4444`.

### Checkboxes & Radio Buttons
- **Base**: 20px box/circle with a solid `#0d0d11` interior and 1.5px `#32323e` border.
- **Selected State**: Background fills with `#7c3aed`; check icon is `#ffffff`.

### Service & Portfolio Cards
- **Surface**: `#0d0d11` base with 1px `#22222a` border and 20px padding.
- **Hover Micro-interaction**: Elevates subtly to `#13131a`, border illuminates to `#32323e`, and action links pivot from `#94a3b8` to `#00f0ff`.