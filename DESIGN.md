---
name: Luminous Intelligence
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
  on-surface-variant: '#464554'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#767586'
  outline-variant: '#c7c4d7'
  surface-tint: '#494bd6'
  primary: '#4648d4'
  on-primary: '#ffffff'
  primary-container: '#6063ee'
  on-primary-container: '#fffbff'
  inverse-primary: '#c0c1ff'
  secondary: '#8127cf'
  on-secondary: '#ffffff'
  secondary-container: '#9c48ea'
  on-secondary-container: '#fffbff'
  tertiary: '#005da8'
  on-tertiary: '#ffffff'
  tertiary-container: '#2676c8'
  on-tertiary-container: '#fdfcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#d4e3ff'
  tertiary-fixed-dim: '#a4c9ff'
  on-tertiary-fixed: '#001c39'
  on-tertiary-fixed-variant: '#004883'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  h1:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 80px
  gutter: 24px
  margin: 64px
---

## Brand & Style
The design system is anchored in a philosophy of "Ethereal Precision." It targets a high-end demographic that values clarity, technological sophistication, and a calm cognitive environment. The brand personality is professional yet visionary, evoking the feeling of a premium physical space—like a sunlit, minimalist studio.

The visual style is a hybrid of **High-End Minimalism** and **Glassmorphism**. It prioritizes generous white space and "breathable" layouts to reduce cognitive load. This is augmented by atmospheric depth through soft blurs and ethereal light play, moving away from flat UI toward a more tactile, three-dimensional digital environment that feels responsive and alive.

## Colors
The palette is centered on "Silk-textured Whites" and "Atmospheric Gradients." The background is not a flat hex code but a subtle radial gradient of off-whites to create a sense of ambient lighting.

- **Primary & Secondary:** A sophisticated blend of soft blue to violet. These are reserved for high-impact moments: primary actions, data visualizations, and active states.
- **Neutral:** A range of cool-toned slates and whites that provide the "silk" texture.
- **Gradients:** Use the accent gradient sparingly to guide the eye toward the most important intelligence or data nodes.
- **Ambient Lighting:** Implement soft, low-opacity "glows" (using blurred circles of primary/secondary colors) behind key content sections to simulate a shallow depth of field.

## Typography
The system utilizes **Manrope** for headlines to provide a modern, balanced, and premium feel. Its geometric yet friendly curves align with the soft aesthetic. **Inter** is used for body text and labels due to its exceptional readability and systematic, functional nature.

Typography should always prioritize hierarchy through scale and weight rather than excessive color. Use the "Label-caps" style for secondary metadata or small headers to provide a clean, structured "Apple-style" rhythm. Maintain high contrast for body text (#1E293B) against the silk backgrounds.

## Layout & Spacing
The layout follows a **Fixed-Fluid Hybrid** model. Content is constrained to a 1440px max-width container to maintain the "premium magazine" feel on large displays. 

Generous white space (XXL units) should be used between major sections to define the "Spacious" brand attribute. The 12-column grid is standard, but inner content within "Frosted Cards" should utilize internal padding of at least 32px (xl) to maintain the airy aesthetic. Align elements strictly to the grid to ensure the minimalist look feels intentional and professional rather than sparse.

## Elevation & Depth
Depth is conveyed through **Glassmorphism and Ambient Shadows**. Rather than traditional drop shadows, this system uses "Backdrop Blurs" (typically 20px to 40px) to create the illusion of layers.

1.  **Base Layer:** The silk-white background.
2.  **Mid Layer:** Translucent frosted glass containers (20% opacity white) with a 1px solid border (40% opacity white).
3.  **Top Layer:** Interactive elements with extra-diffused, 5% opacity shadows that use a subtle tint of the primary color (#6366F1) to simulate color bleeding from the light source.
4.  **Visual Interest:** 3D abstract shapes (nodes/streams) should be positioned between the background and mid-layers, rendered with a shallow depth of field (foreground and background blur) to create a high-fidelity photographic quality.

## Shapes
The shape language is "Soft-Organic." Hard corners are strictly avoided. A standard `roundedness: 2` (0.5rem base) is used for small utility elements, while large structural containers (cards) use a more exaggerated 24px radius to emphasize the "soft and elegant" vibe. 

Interactive components like buttons use a slightly more refined 12px radius. Any 3D assets or data nodes should feature spherical or pill-shaped geometry to maintain consistency with the rounded UI elements.

## Components
- **Frosted Cards:** The primary container. Must have a `backdrop-filter: blur(20px)`, a semi-transparent white background, and a "light-leak" border—a subtle 1px stroke that is brighter at the top-left to simulate light hitting the edge.
- **Intelligence Buttons:** Primary buttons use the soft blue-to-violet gradient with white text. Secondary buttons are "Ghost-Glass"—translucent with a subtle border.
- **Data Nodes:** Custom components for visualizing intelligence. These should look like 3D spheres connected by thin, glowing data streams (1px lines with a subtle glow filter).
- **Glass Inputs:** Input fields should be subtle. Instead of a full background, use a bottom border that expands to a full frosted glass effect upon focus.
- **Ambient Chips:** Small indicators for categories, using low-saturation versions of the primary/secondary colors with 10% opacity backgrounds and 100% opacity text.
- **Segmented Controls:** Pill-shaped glass containers with a sliding "Silk" white active state that lifts slightly off the surface using a soft shadow.