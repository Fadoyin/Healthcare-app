---
name: Clinical Precision
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#434653'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#737784'
  outline-variant: '#c3c6d5'
  surface-tint: '#1d59c1'
  primary: '#003c90'
  on-primary: '#ffffff'
  primary-container: '#0f52ba'
  on-primary-container: '#bcceff'
  inverse-primary: '#b0c6ff'
  secondary: '#006970'
  on-secondary: '#ffffff'
  secondary-container: '#8df2fc'
  on-secondary-container: '#006f77'
  tertiary: '#324257'
  on-tertiary: '#ffffff'
  tertiary-container: '#49596f'
  on-tertiary-container: '#bfd0ea'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#b0c6ff'
  on-primary-fixed: '#001945'
  on-primary-fixed-variant: '#00419c'
  secondary-fixed: '#8df2fc'
  secondary-fixed-dim: '#70d6df'
  on-secondary-fixed: '#002022'
  on-secondary-fixed-variant: '#004f54'
  tertiary-fixed: '#d3e4fe'
  tertiary-fixed-dim: '#b7c8e1'
  on-tertiary-fixed: '#0b1c30'
  on-tertiary-fixed-variant: '#38485d'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  container-max: 1440px
  gutter: 20px
---

## Brand & Style

The design system is engineered for high-stakes healthcare environments where clarity, speed of cognition, and trust are paramount. The "Clean Clinical" aesthetic balances the sterile efficiency of a medical facility with a modern, approachable software experience. 

The visual style leans into **Modern Corporate Minimalism** with a focus on functional aesthetics. It avoids decorative flourishes in favor of structured data visualization and a calm, reassuring interface. By utilizing generous whitespace and a disciplined color application, the design system minimizes cognitive load for clinicians managing complex data sets like medication logs and patient shift schedules. The emotional response is one of controlled professional competence and absolute reliability.

## Colors

This design system utilizes a palette rooted in "Medical Blues" and "Soft Teals" to evoke cleanliness and professional trust. 

- **Primary (Sapphire Blue):** Used for primary actions, active states, and brand presence. It provides high contrast against white backgrounds to ensure critical navigation is obvious.
- **Secondary (Teal):** Used for supportive interactive elements and data categorization, offering a softer visual alternative to the primary blue.
- **Neutral/Background:** A range of crisp whites and very light "Cool Grays" (Slate) are used to create distinct content areas without harsh transitions.
- **Semantic Colors:** Success, Warning, and Error colors are calibrated for high accessibility (WCAG AA compliant) to ensure critical alerts are never missed in fast-paced clinical settings.

## Typography

The design system utilizes **Inter** exclusively to ensure maximum legibility across dense, data-heavy interfaces. Inter’s tall x-height and distinctive glyphs make it ideal for reading medication dosages and numerical values where precision is critical.

- **Headlines:** Set with tight letter spacing and heavier weights to provide clear structural anchors for page sections.
- **Body Text:** Standardized at 14px and 16px for comfortable reading of patient notes.
- **Labels:** Used for table headers and metadata; uppercase styles are used sparingly for secondary categorization to maintain a clean hierarchy.
- **Data Display:** When displaying numerical logs or schedules, tabular lining figures should be enabled to ensure columns of numbers align perfectly.

## Layout & Spacing

This design system follows a strict **8px grid system** to maintain vertical rhythm and predictable alignment. 

- **Layout Model:** A fluid grid with a maximum container width of 1440px for desktop to prevent line lengths from becoming unreadable on ultra-wide monitors.
- **Grid Structure:** A 12-column system for desktop, 8-column for tablet, and 4-column for mobile.
- **Padding:** Internal card padding is standardized at 24px (lg) to ensure data-heavy content feels airy and organized.
- **Dense Mode:** For clinical dashboards, a "Compact" spacing variant is permitted, reducing `md` to 12px and `lg` to 16px to maximize information density on single screens.

## Elevation & Depth

To maintain a "Clinical Clean" feel, depth is communicated through **Tonal Layering** supplemented by **Fine-Line Borders** rather than heavy shadows.

- **Level 0 (Background):** Surface color (`#F8FAFC`).
- **Level 1 (Cards/Content):** Pure white (`#FFFFFF`) with a 1px border in a light cool-gray (`#E2E8F0`). 
- **Level 2 (Dropdowns/Modals):** Pure white with a subtle ambient shadow (0px 4px 12px, 5% opacity black) to indicate temporary focus over the main UI.
- **Interactive States:** Hover states on interactive elements should shift the background color slightly darker or increase border-weight rather than increasing shadow depth, keeping the UI feeling "flat" and efficient.

## Shapes

The shape language is structured and dependable. A standard **8px (0.5rem) radius** is applied to most UI components including buttons, input fields, and cards. This provides a modern, approachable feel while maintaining the "professional/grid-based" integrity of a medical platform. Large containers or "Main Action" hero buttons may use the `rounded-lg` (16px) variant to stand out from the data grid.

## Components

- **Buttons:** Primary buttons use the Primary Blue with white text. Secondary buttons use a ghost style (Primary Blue border and text). Height is standardized at 40px for standard and 32px for compact logs.
- **Inputs:** Text fields use a 1px border (`#CBD5E1`). On focus, the border transitions to Primary Blue with a 2px "Focus Ring" of 10% opacity blue.
- **Status Chips:** High-contrast background tints with dark text. (e.g., Success: Light Green background, Dark Green text). Used for "Patient Status" or "Medication Administered."
- **Data Tables:** The core of the system. Rows have a 48px minimum height. Zebra-striping is used for long logs using the Neutral color. Header rows are pinned and use the `label-md` typography.
- **Cards:** Used to group patient information. Every card must have a 1px border and a consistent 24px internal padding.
- **Alerts:** Inline banners that span the width of their container. They use semantic colors for the left-hand border-accent (4px width) to ensure immediate identification of urgency.