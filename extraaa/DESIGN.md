---
name: Vibrant Scholastic System
colors:
  surface: '#faf8ff'
  surface-dim: '#d9d9e5'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3fe'
  surface-container: '#ededf9'
  surface-container-high: '#e7e7f3'
  surface-container-highest: '#e1e2ed'
  on-surface: '#191b23'
  on-surface-variant: '#434655'
  inverse-surface: '#2e3039'
  inverse-on-surface: '#f0f0fb'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#8e3c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#b54e00'
  on-tertiary-container: '#ffece5'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdbca'
  tertiary-fixed-dim: '#ffb690'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#783200'
  background: '#faf8ff'
  on-background: '#191b23'
  surface-variant: '#e1e2ed'
  action-pink: '#FF4E7E'
  campus-navy: '#1A1D2B'
  surface-gray: '#F8FAFC'
  border-subtle: '#E2E8F0'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-base:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  gutter: 16px
  bento-gap: 20px
---

## Brand & Style

The design system is built to balance the high-energy environment of student life with the rigorous efficiency of campus administration. It moves away from the "muddy" aesthetics of the past toward a **Corporate Modern** style with **Glassmorphic** accents. 

The visual personality is "Professional Dynamism." It achieves this through high-contrast interfaces that favor clarity over decoration, while utilizing a "Bento Box" grid logic to organize complex data into digestible, tactile containers. The result is a platform that feels trustworthy to faculty yet modern and accessible to students.

**Design Pillars:**
- **Clarity over Complexity:** Use generous whitespace and strict typographic hierarchies.
- **Vibrant Precision:** Employ high-saturation accents against clean, light backgrounds to signal action and priority.
- **Structured Depth:** Utilize soft shadows and subtle backdrop blurs to define the functional layers of the "Bento" layout.

## Colors

This design system utilizes a high-contrast palette anchored by **Electric Blue** to evoke trust and institutional stability. 

- **Primary (#2563EB):** Used for primary actions, active navigation states, and brand-critical identifiers.
- **Secondary (#10B981):** Represents "Success" states, lab availability, and positive progress.
- **Tertiary (#F97316):** An energetic sunset orange reserved for urgent alerts, notifications, or "Warning" level attention.
- **Neutral/Surface:** We employ a range of cool grays (from `#F8FAFC` to `#1A1D2B`) to maintain a clean environment that allows the vibrant accent colors to pop without overwhelming the user.

Avoid gradients that mix chromatic hues; instead, use monochromatic tints for depth or solid fills for maximum legibility.

## Typography

The typography system relies exclusively on **Inter** to ensure a systematic, utilitarian feel that works perfectly for data-heavy campus operations. 

- **Display Styles:** Use the Heavy (800) weight for main landing headers. The tight letter spacing at large sizes creates a sophisticated, "editorial" look.
- **Readability:** Body text uses a standard 16px base with a generous 1.6 line height to prevent fatigue during long reading sessions (e.g., policy documents or service descriptions).
- **Labels:** Small, uppercase labels are used for category tags (like "CAMPUS SERVICE PLATFORM") to provide clear hierarchy without taking up significant vertical space.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model optimized for the "Bento Box" aesthetic. 

- **Desktop (1280px+):** A 12-column grid with 20px gaps. Content is grouped into logical "tiles" (the Bento approach). Use varying column spans (e.g., a 2/3 width tile next to a 1/3 width tile) to create visual interest.
- **Tablet (768px - 1279px):** Tiles reflow to a 2-column masonry or stack. Gaps reduce to 16px.
- **Mobile (<768px):** A single-column vertical stack. Container margins are set to 16px to maximize screen real estate for information.

Spacing follows an 8px base scale. All padding and margins between elements must be multiples of 8 to ensure a rigorous, mathematical rhythm.

## Elevation & Depth

To achieve a modern look without the "muddiness" of heavy gradients, the design system uses **Tonal Layering** and **Glassmorphism**.

1.  **The Canvas:** The background remains a very light gray (`#F8FAFC`).
2.  **The Tiles (Bento):** Tiles are white with a 1px border (`#E2E8F0`) and a very soft, diffused shadow (15% opacity, 20px blur, 4px Y-offset).
3.  **The Glass Layer:** For overlays or prominent statistics cards, use a backdrop-blur (12px) with a semi-transparent white fill (80% opacity). This creates depth by allowing the background content colors to hint through without sacrificing legibility.
4.  **Active Depth:** When a tile is hovered or focused, it "lifts" slightly (shadow expands) to provide tactile feedback.

## Shapes

The shape language is defined by **Rounded (0.5rem)** corners. This specific level of roundedness strikes the balance between the friendliness expected by students and the structure required by an enterprise-grade service platform.

- **Standard Elements:** Buttons, input fields, and small cards use `0.5rem`.
- **Large Containers (Bento Tiles):** Use `rounded-lg` (1rem) to emphasize the grouping of content.
- **Modal Overlays:** Use `rounded-xl` (1.5rem) to signify a distinct break from the main grid layer.

## Components

### Buttons
- **Primary:** Solid `#2563EB` with white text. High contrast, 0.5rem roundedness.
- **Secondary/Action:** Solid `#10B981` (Success) or `#FF4E7E` (Accent).
- **Ghost:** Transparent background with a 1px border of the brand color. Used for less critical actions.

### Cards (Bento Tiles)
- Tiles must have consistent internal padding (24px).
- Every tile should have a clear header or icon in the top-left to define its purpose.
- Use the Glassmorphism effect for "Live" or "Real-time" data cards to make them feel more dynamic.

### Input Fields
- White background with a 1px border (`#E2E8F0`).
- On focus, the border shifts to the primary electric blue with a 3px soft outer glow.

### Chips & Status Indicators
- Use small, rounded-pill shapes with a light-tinted background of the status color (e.g., light green background with dark green text for "Active").

### Lists
- Clean, borderless list items separated by a subtle horizontal divider (`#F1F5F9`).
- Use icons as leading elements to help users scan for specific service types (Support, Lab, Leave).