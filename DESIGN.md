---
name: "Clearwater Cancer Research"
description: "A calm, trustworthy, and hopeful editorial design system for cancer research education, clinical trial discovery, and patient-first science communication."
---

## Overview

Clearwater Cancer Research is an educational and clinical resource designed for patients, families, and students. The visual language balances clinical credibility with human warmth through generous white space, structured card layouts, and an editorial typographic hierarchy.

- **Brand Personality:** Calm, trustworthy, clear, and quietly hopeful—never clinical to the point of coldness, and never sensational or alarming.
- **Design Style:** Editorial Minimalism paired with Modern Healthcare clarity. Crisp white grounds (`#FFFFFF`), deep navy-blue primary anchors, soothing teal secondary accents, and a restrained warm amber accent used sparingly for hopeful highlights and active states.

## Colors

A pure white ground creates an open, breathable reading environment. Deep blue establishes institutional trust, teal brings calm medical clarity, and a single warm terracotta-amber accent provides gentle human warmth without visual noise.

- **Primary (Deep Blue):** Anchors primary actions, navigation highlights, and key structural headings.
- **Secondary (Teal):** Supports educational callouts, research tags, and secondary interactive elements.
- **Tertiary / Warm Accent:** Used sparingly for hopeful highlights, active trial status indicators, and warm editorial touches.
- **Surfaces:** Pure white (`#FFFFFF`) primary canvas with soft cool-neutral container steps (`#F4F6FA`, `#EDF0F5`) for cards and callout panels.

```yaml
colors:
  accent: "#B45309"
  on-accent: "#FFFFFF"
  accent-soft: "#FEF3C7"
  on-accent-soft: "#78350F"
  success: "#0F766E"
  on-success: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  light:
    primary: "#1B3B6F"
    on-primary: "#FFFFFF"
    primary-container: "#D8E2FF"
    on-primary-container: "#0A2F63"
    secondary: "#006A63"
    on-secondary: "#FFFFFF"
    secondary-container: "#D4F5F0"
    on-secondary-container: "#003733"
    tertiary: "#964907"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFEDE5"
    on-tertiary-container: "#522300"
    background: "#FFFFFF"
    on-background: "#1A1B1F"
    surface: "#FFFFFF"
    on-surface: "#1A1B1F"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F7FA"
    surface-container: "#EDF0F5"
    surface-container-high: "#E4E8F0"
    surface-variant: "#E0E2ED"
    on-surface-variant: "#43474F"
    outline: "#6B7280"
    outline-variant: "#D1D5DB"
  dark:
    primary: "#ACC7FF"
    on-primary: "#0A2F63"
    primary-container: "#1B3B6F"
    on-primary-container: "#D8E2FF"
    secondary: "#80D5CB"
    on-secondary: "#003733"
    secondary-container: "#00504A"
    on-secondary-container: "#D4F5F0"
    tertiary: "#FFB68A"
    on-tertiary: "#522300"
    tertiary-container: "#632C00"
    on-tertiary-container: "#FFEDE5"
    background: "#121317"
    on-background: "#E3E2E7"
    surface: "#121317"
    on-surface: "#E3E2E7"
    surface-container-lowest: "#0D0E12"
    surface-container-low: "#1A1B1F"
    surface-container: "#1E1F23"
    surface-container-high: "#292A2E"
    surface-variant: "#43474F"
    on-surface-variant: "#C4C6D1"
    outline: "#8E909A"
    outline-variant: "#43474F"
```

## Typography

**Source Serif 4** brings editorial authority and warmth to display titles and section headings, while **Inter** provides crisp, high-legibility body copy, navigation, and form controls. **Source Code Pro** is reserved for clinical trial identifiers and reference codes.

- Every display and headline level above `32px` defines a `-mobile` counterpart (`<= 32px`) for mobile viewports.
- Body copy maintains a comfortable 1.6 line-height ratio and is bounded to 60–72 characters per line for effortless reading.

```yaml
typography:
  display-lg:
    fontFamily: "Source Serif 4"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Source Serif 4"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Source Serif 4"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Source Serif 4"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Source Serif 4"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.1px
  headline-sm:
    fontFamily: "Source Serif 4"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a **Fixed-Max-Width 12-Column Grid** (`max-w-6xl` / `1152px`–`1200px`) on desktop (`1280px`) with `24px`–`32px` gutters, collapsing cleanly to a single-column **Fluid Grid** with `20px`–`24px` horizontal margins on mobile (`390px`). A strict `4px` / `8px` spacing rhythm ensures generous breathing room between sections and inside cards.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-sm: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layering and Low-Contrast Outlines** rather than heavy drop shadows. White cards sit on `surface-container-low` (`#F5F7FA`) bands or rest on `#FFFFFF` with crisp `1px` `outline-variant` (`#D1D5DB`) borders. Interactive cards may use a subtle, diffused shadow on hover (`0 4px 16px rgba(27, 59, 111, 0.06)`).

## Shapes

Gentle, approachable corner radii soften the clinical subject matter without feeling playful.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, unhurried, and purposeful. Interactive state changes (button hovers, filter chips, accordion disclosures) respond smoothly without sudden snaps or decorative looping animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Clear, empathetic, grounded, and hopeful. Explain medical concepts in plain language alongside accurate scientific terms.
- **Capitalisation:** Sentence case for headings, buttons, navigation links, and badges.
- **Content Integrity:** Never invent statistics, survival rates, or fake trial outcomes. Present qualitative explanations, real-world clinical trial structures (Phase I–III, eligibility criteria, recruiting status), and verifiable educational framing.
- **Imagery:** Warm, hopeful, human-centered photography and calm abstract scientific illustrations—never alarming medical imagery, distressed patients, or sterile hospital clichés.
- **Do's and Don'ts:**
  - **Do** use generous card padding (`24px`–`32px`), clear section dividers, and accessible WCAG AA contrast on every surface.
  - **Do** keep navigation consistent across Home, Cancer Type Article, Research Explainer, and Clinical Trial Finder.
  - **Don't** use alarming red alert banners for general content, invented percentages, or dense walls of unbroken text.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
