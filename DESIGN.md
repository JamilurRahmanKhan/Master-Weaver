# Design System Strategy: The Tactile Editorial

## 1. Overview & Creative North Star
**Creative North Star: "The Master Weaver"**

This design system moves away from the rigid, boxy layouts of traditional corporate manufacturing. Instead, it adopts a "High-End Editorial" aesthetic that mirrors the tactile nature of premium textiles. We treat the digital canvas like a high-fashion lookbook: expansive white space, intentional asymmetry, and a sophisticated layering of textures. 

The goal is to balance "Industrial Precision" (clean lines, sans-serif utility) with "Artisan Elegance" (serif typography, soft tonal shifts). We break the "template" look by using overlapping elements—such as a high-resolution fabric macro-shot bleeding behind a `surface-container-lowest` card—to create a sense of physical depth and craftsmanship.

---

## 2. Colors & Surface Philosophy
Our palette is rooted in the heritage of navy and the organic warmth of raw fibers (beige/gray). 

*   **Primary (#000a1e / #002147):** Use for high-authority moments. This isn't just "blue"; it’s the color of depth and trust.
*   **Secondary & Tertiary (#5e604d / #060d00):** These muted greens are our "organic" markers. Use them sparingly for accents, icons, or success states to ground the industrial navy in nature.
*   **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning. To separate content, use a background shift—place a `surface-container-low` section against a `surface` background. The eye should perceive boundaries through "tone," not "lines."
*   **Surface Hierarchy & Nesting:** Treat the UI as layers of fabric. 
    *   **Base:** `surface` (#faf9f7).
    *   **Layer 1:** `surface-container-low` for large content blocks.
    *   **Layer 2 (The Lift):** `surface-container-lowest` (#ffffff) for the most important interactive cards.
*   **The Glass & Gradient Rule:** For navigation bars or floating action menus, use Glassmorphism. Apply `surface` with 80% opacity and a `20px` backdrop-blur. For Hero CTAs, use a subtle linear gradient from `primary` to `primary_container` to give the button a "sheen" reminiscent of silk.

---

## 3. Typography
We use a high-contrast pairing to bridge the gap between a heritage mill and a modern tech-forward manufacturer.

*   **Display & Headlines (Noto Serif):** These are our "Editorial" voices. 
    *   `display-lg` (3.5rem) should be used for evocative brand statements. Use `primary` color and generous letter-spacing (-0.02em) to feel authoritative.
*   **Titles & Body (Manrope):** This is our "Industrial" voice. 
    *   `body-lg` (1rem) provides high readability for technical textile specs.
    *   `label-md` (0.75rem) in all-caps with `0.1rem` letter-spacing should be used for categories (e.g., "FABRIC COMPOSITION") to mimic garment tags.
*   **The Signature Shift:** Occasionally use `notoSerif` in *italic* for sub-headlines within a `manrope` body block to highlight "premium" keywords.

---

## 4. Elevation & Depth
We reject harsh shadows. Depth must feel like ambient light hitting a textured surface.

*   **The Layering Principle:** Avoid shadows for static cards. Achieve separation by placing a `surface-container-lowest` card (Pure White) on a `surface-container` background (Light Gray/Beige).
*   **Ambient Shadows:** For interactive floating elements (Modals, Hovered Cards), use a multi-layered shadow:
    *   `box-shadow: 0 10px 30px rgba(0, 33, 71, 0.04), 0 4px 8px rgba(0, 33, 71, 0.02);`
    *   Notice the shadow color is a tiny fraction of our `primary_container` navy, not black.
*   **The "Ghost Border" Fallback:** If a UI element (like a search input) disappears into the background, use a "Ghost Border": `outline-variant` (#c4c6cf) at 15% opacity.
*   **Roundedness Scale:** 
    *   **Cards:** Use `xl` (1.5rem) to soften the "industrial" edge.
    *   **Buttons/Chips:** Use `full` (9999px) for a modern, pill-shaped aesthetic that contrasts against the serif headers.

---

## 5. Components

### Buttons
*   **Primary:** Pill-shaped (`full`), `primary` background, `on_primary` text. Add a subtle inner-glow (top-down gradient) for a premium feel.
*   **Secondary:** Pill-shaped, `outline-variant` Ghost Border (20% opacity), `primary` text.
*   **Interaction:** On hover, the primary button should shift to `primary_container` and scale slightly (1.02x).

### Cards
*   **Rule:** Forbid divider lines. 
*   **Style:** Use `xl` (1.5rem) corner radius. Use `spacing-6` (2rem) for internal padding to ensure "Lots of White Space."
*   **Content:** Images should always have a `md` (0.75rem) radius *inside* the card to create a nested, framed look.

### Input Fields
*   **Style:** `surface_container_low` background with no border. 
*   **State:** On focus, transition to a `Ghost Border` using `primary` at 30% opacity. Label typography should be `label-md` in `on_surface_variant`.

### Textile Chips
*   **Usage:** For filtering fabric types (Linen, Wool, Silk).
*   **Style:** `secondary_container` background with `on_secondary_container` text. Use `full` roundedness.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical margins. A headline might be offset to the left while the body copy sits in a 66% width container to the right.
*   **Do** use high-quality macro photography of textiles as background textures (low opacity).
*   **Do** use `spacing-16` or `spacing-20` between major sections to let the design breathe.

### Don't
*   **Don't** use 100% black (#000000). Always use `on_surface` (#1b1c1b) for text.
*   **Don't** use sharp 90-degree corners. It breaks the "Tactile" promise of the brand.
*   **Don't** use standard "Drop Shadows." If you can see the shadow clearly, it’s too heavy. It should feel felt, not seen.
*   **Don't** overcrowd the viewport. If in doubt, add more white space using the `spacing-12` token.