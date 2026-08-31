---
name: George Mushore Portfolio
colors:
  # Raw palette
  primary: "hsl(25, 61%, 49%)"
  primary-2: "hsla(25, 89%, 76%, 0.864)"
  secondary: "hsl(233, 26%, 24%)"
  accent: "hsl(233, 8%, 82%)"
  neutral: "hsl(233, 8%, 82%)"
  neutral-mute: "hsl(240, 7%, 97%)"
  neutral-soft: "hsl(232, 8%, 21%)"

  # Semantic roles — light mode
  background: "hsl(240, 7%, 97%)"
  on-background: "hsl(233, 26%, 24%)"
  surface: "hsl(240, 7%, 97%)"
  on-surface: "hsl(233, 26%, 24%)"
  on-surface-variant: "hsl(232, 8%, 21%)"

  # Semantic roles — dark mode
  surface-dark: "#171718ff"
  on-surface-dark: "#f7f7f8ff"
  on-surface-variant-dark: "#c4c4c5ff"

  # Glass
  glass-light: "rgba(255, 255, 255, 0.3)"
  glass-dark: "hsla(233, 36%, 34%, 0.5)"
  glass-border: "rgba(255, 255, 255, 0.05)"
  glass-border-accent: "rgba(209, 118, 57, 0.3)"

  # RGB raw values (for rgba() use)
  primary-rgb: "209, 118, 57"
  accent-rgb: "196, 197, 209"
  secondary-rgb: "35, 44, 73"

typography:
  display-lg:
    fontFamily: Libre Baskerville
    fontSize: 64px
    fontWeight: "700"
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Libre Baskerville
    fontSize: 56px
    fontWeight: "700"
    lineHeight: 62px
  headline-md:
    fontFamily: Libre Baskerville
    fontSize: 32px
    fontWeight: "700"
    lineHeight: 40px
  headline-sm:
    fontFamily: Libre Baskerville
    fontSize: 22px
    fontWeight: "700"
    lineHeight: 30px
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 29px
  body-md:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
  label-sm:
    fontFamily: Source Sans 3
    fontSize: 12px
    fontWeight: "600"
    lineHeight: 16px
    letterSpacing: 0.08em

rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 1rem
  lg: 1.25rem
  xl: 1.5rem
  full: 9999px

spacing:
  unit: 8px
  container-padding: 24px
  card-gap: 16px
  section-margin: 40px
  glass-padding: 20px

components:
  glass-card-standard:
    backgroundColor: "{colors.glass-light} / {colors.glass-dark}"
    backdropFilter: blur(10px)
    border: 1px solid {colors.glass-border}
    rounded: "{rounded.lg}"
    padding: 2rem
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)"
  glass-card-elevated:
    backgroundColor: "{colors.glass-light} / {colors.glass-dark}"
    backdropFilter: blur(10px)
    border: 5px left solid {colors.primary}
    rounded: "{rounded.xl}"
    padding: 3rem
    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.1)"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0.875rem 2rem
    boxShadow: "0 4px 15px rgba({colors.primary-rgb}, 0.3)"
  button-primary-hover:
    transform: translateY(-3px)
    boxShadow: "0 8px 25px rgba({colors.primary-rgb}, 0.4)"
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.on-background}"
    border: 2px solid {colors.primary}
    rounded: "{rounded.full}"
    height: 48px
    padding: 0.875rem 2rem
  button-secondary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    transform: translateY(-3px)
  passion-card:
    backgroundColor: "{colors.glass-light} / {colors.glass-dark}"
    backdropFilter: blur(10px)
    rounded: "{rounded.lg}"
    padding: 2rem
    border: 1px solid {colors.glass-border}
    transition: transform 0.3s ease, box-shadow 0.3s ease
  passion-card-hover:
    transform: translateY(-5px)
    boxShadow: "0 15px 35px rgba({colors.primary-rgb}, 0.15)"
    borderColor: "{colors.glass-border-accent}"
---

## Brand & Style

This portfolio embodies a problem-solving identity — not a résumé of credentials, but a record of transformation. Every decision made, every system built, starts with a question: _what needs to change, and why?_ The brand personality holds two forces in tension: the warmth of things rooted in earth (Burnt Orange) and the clarity of things reaching skyward (Deep Navy). Ancient patterns, new forms.

The design philosophy is **deep-roots minimalism**: what endures strips away what is decorative. Backgrounds recede like open land — vast, unhurried. Glassmorphism surfaces rise above them like things becoming visible through mist, information layering itself into meaning without force. Transitions blur and clarify in sequence, echoing how understanding arrives — not all at once, but in waves. The interface breathes. It does not rush the eye.

## Colors

Color strategy centers on a warm-neutral foundation. The burnt orange primary creates a distinctive signature color without being aggressive. The navy secondary provides structure and contrast in dark mode while functioning as readable text in light mode.

- **Primary (Burnt Orange):** `hsl(25, 61%, 49%)` — used on buttons, active states, gradient text, section dividers, and card borders on hover.
- **Secondary (Deep Navy):** `hsl(233, 26%, 24%)` — dark mode background and light mode heading text.
- **Accent / Neutral (Silver Gray):** `hsl(233, 8%, 82%)` — borders, muted labels, and secondary text in dark mode.
- **Background:** Off-white `hsl(240, 7%, 97%)` in light mode; deep navy in dark mode. The shift is seamless via `prefers-color-scheme`.
- **Glass surfaces:** Never solid — `rgba(255,255,255,0.3)` in light, `hsla(233,36%,34%,0.5)` in dark.

## Typography

Two typefaces — one that carries weight of form, one that moves with ease — create a voice that is precise without being cold. Headings speak. Body text listens.

- **Libre Baskerville (Serif):** All headings (`h1`–`h4`). High contrast, deliberate x-height. Italic style carries emphasis — used for questions, provocations, and callouts that invite the reader to pause.
- **Source Sans 3 (Sans-serif):** All body text and UI labels. Optical sizing enabled. 18px base for glass-surface legibility. Conversational, not clinical.
- **Gradient text:** Hero and page titles use `linear-gradient(135deg, primary, primary-2)` with `-webkit-background-clip: text` — light moving across a surface, like early morning.

## Layout & Spacing

Layout follows a single-column content model with generous vertical breathing room, centered in a constrained max-width.

- **8px base grid** governs all spacing tokens.
- **Container max-width:** 800px (home hero), 900px (about/blog). Centered via `margin: 0 auto`.
- **Section separation:** 4–5rem vertical margins between sections ensure distinct content regions without hard dividers.
- **Responsive breakpoint:** `640px` (desktop threshold defined in CSS vars). Below 768px, hero font scales down and action buttons stack full-width.

## Elevation & Depth

Depth achieved through backdrop blur and selective transparency rather than heavy shadows.

- **Level 1 (Base):** Solid `--bg` background (`neutral-mute` or `secondary`).
- **Level 2 (Standard Card):** `backdrop-filter: blur(10px)`, glass-light/dark background, 1px glass-border.
- **Level 3 (Philosophy/Elevated):** Same blur + `border-left: 5px solid primary` + larger shadow spread.
- **Shadows:** Soft and low-opacity — `0 10px 30px rgba(0,0,0,0.1)`. On hover, shadows shift to primary-tinted: `rgba(primary-rgb, 0.15)`.

## Shapes

Shape language is soft and organic, avoiding sharp or aggressive corners.

- **Standard cards:** `16px` (`rounded.md`) border-radius — grounded but approachable.
- **Philosophy/elevated cards:** `24px` — more visual weight signals importance.
- **Buttons:** `9999px` (`rounded.full`) pill shape — tactile, modern, distinct from card shapes.
- **Section dividers:** 50px × 3px pill `border-radius: 2px` underline via `::after` pseudo-element.

## Components

### Glass Cards

Standard cards (`passion-card`, `intro-section`) use `blur(10px)` and 1px solid border. Hover lifts with `translateY(-5px)` and promotes a primary-tinted shadow, signaling interactivity without full redraws.

Elevated cards (`philosophy-card`) use a `5px solid primary` left border as a structural accent, replacing the uniform border with a directional visual weight.

### Buttons

Two variants: primary (solid orange, pill, elevation shadow) and secondary (transparent, orange outline, pill). Both share identical sizing and font treatment. Hover state on secondary fills to solid orange, collapsing the distinction — reinforcing that both lead somewhere valuable.

### Animations

- **Page entry:** `fadeIn` keyframe — 0.8s `ease-out`, from `opacity: 0` + `translateY(20px)` to resting state.
- **Page transitions (Nuxt):** `blur(1rem)` + `opacity: 0` on leave; grayscale on layout change.
- **Card hover:** `transition: transform 0.3s ease, box-shadow 0.3s ease` — intentionally matched across all interactive cards for rhythm.

### Section Titles

`::after` pseudo-element draws a 50px × 3px primary-colored underline, horizontally centered. Provides visual hierarchy without adding extra markup.
