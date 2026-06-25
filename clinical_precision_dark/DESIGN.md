---
name: Clinical Precision Dark
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#37393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#c3c6d5'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#8d909e'
  outline-variant: '#434653'
  surface-tint: '#b0c6ff'
  primary: '#b0c6ff'
  on-primary: '#002c6f'
  primary-container: '#0f52ba'
  on-primary-container: '#bcceff'
  inverse-primary: '#1d59c1'
  secondary: '#4ae183'
  on-secondary: '#003919'
  secondary-container: '#06bb63'
  on-secondary-container: '#00431f'
  tertiary: '#ffb4a9'
  on-tertiary: '#690001'
  tertiary-container: '#aa2017'
  on-tertiary-container: '#ffbeb5'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#b0c6ff'
  on-primary-fixed: '#001945'
  on-primary-fixed-variant: '#00419c'
  secondary-fixed: '#6bfe9c'
  secondary-fixed-dim: '#4ae183'
  on-secondary-fixed: '#00210c'
  on-secondary-fixed-variant: '#005228'
  tertiary-fixed: '#ffdad5'
  tertiary-fixed-dim: '#ffb4a9'
  on-tertiary-fixed: '#410000'
  on-tertiary-fixed-variant: '#910807'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style
This design system is built for high-stakes clinical environments, prioritizing legibility and reduced eye strain during extended night shifts. The brand personality is authoritative, precise, and utilitarian, evoking a sense of calm reliability. 

The style utilizes a **High-Contrast / Modern** approach. It leverages deep obsidian backgrounds to eliminate light pollution in darkened rooms, while using vibrant, medically-coded accents to draw immediate attention to critical data. The aesthetic is "Technical Minimalism"—where every line and pixel serves a functional purpose, stripping away decorative elements in favor of data density and clarity.

## Colors
The palette is engineered for maximum readability in dark mode. 

- **Primary Blue (#0f52ba):** Used for primary actions, active states, and branding. It is calibrated to stand out against the #0a0a0a background without causing "vibration" or halos.
- **Surface Tiers:** Backgrounds use a pure #0a0a0a. Cards and containers use #1a1a1a to provide subtle separation. Overlays and tooltips use #262626.
- **Functional Accents:** Secondary green (#2ecc71) denotes normal physiological ranges or success. Tertiary red (#e74c3c) is reserved strictly for alerts and critical warnings.
- **Typography:** Text uses pure white (#ffffff) for maximum contrast, with reduced opacity (70-85%) for secondary information to manage visual hierarchy.

## Typography
The typography system uses a tri-font strategy to balance impact, readability, and technical precision.

1.  **Hanken Grotesk (Headlines):** A sharp, contemporary grotesque used for titles to provide a modern, professional look.
2.  **Inter (Body):** The workhorse for all interface text. Its high x-height and systematic design ensure legibility at small sizes.
3.  **JetBrains Mono (Labels/Data):** Specifically used for patient vitals, timestamps, and IDs. The monospaced nature ensures that fluctuating numbers do not cause layout shifts and are easy to scan vertically.

All typography must maintain a contrast ratio of at least 7:1 against their respective backgrounds to meet AAA standards for low-light accessibility.

## Layout & Spacing
The design system employs a **Fixed Grid** model for desktop dashboards to ensure data is always in a predictable location. 

- **Desktop:** 12-column grid with a 1440px max-width, 24px gutters, and 32px side margins.
- **Tablet:** 8-column grid with 24px gutters and 24px margins.
- **Mobile:** 4-column fluid grid with 16px gutters and 16px margins.

Spacing follows a strict 4px base unit. Data-heavy tables should utilize "compact" spacing (8px cell padding), while educational or reading views should use "relaxed" spacing (16px+ padding) to enhance focus.

## Elevation & Depth
In this dark-mode-first system, depth is communicated through **Tonal Layers** and **Low-contrast outlines** rather than traditional shadows, which can appear muddy on near-black backgrounds.

- **Level 0 (Background):** #0a0a0a. The base canvas.
- **Level 1 (Card/Surface):** #1a1a1a. Elevated surfaces use a 1px border of #ffffff (10% opacity) to define edges.
- **Level 2 (Modals/Popovers):** #262626. These use a 1px border of #ffffff (20% opacity) and a very subtle 16px blur shadow with 40% opacity black to lift them off the Level 1 surface.

Avoid heavy blurs; maintain crisp, structural definitions between UI tiers.

## Shapes
This design system uses a **Soft (0.25rem)** roundedness approach. This maintains the "clinical" and "precise" feel by staying close to a formal grid, while softening the corners just enough to prevent the UI from feeling aggressive or dated.

- **Standard Buttons/Inputs:** 4px (0.25rem) radius.
- **Cards/Modules:** 8px (0.5rem) radius.
- **Status Pills:** Fully rounded (pill-shaped) to distinguish them from interactive buttons.

## Components
- **Buttons:** Primary buttons are solid #0f52ba with white text. Secondary buttons use a ghost style (1px border, white text). High-alert buttons use solid #e74c3c.
- **Input Fields:** Backgrounds are #0a0a0a with a 1px #ffffff (20% opacity) border. On focus, the border changes to the primary blue with a subtle outer glow.
- **Cards:** Used for grouping patient data. Background is #1a1a1a. Headers within cards should have a subtle bottom divider of 1px white (5% opacity).
- **Status Chips:** Small, high-contrast badges. Use a background of the status color at 20% opacity with a 100% opacity text of the same color for optimal legibility (e.g., Green text on dark green tint).
- **Vitals Monitor:** A custom component displaying real-time data using JetBrains Mono. Numbers should be 1.5x larger than the accompanying label text.
- **Lists:** Use subtle dividers (1px, 5% white) only when necessary; otherwise, use 8px spacing to define list items.