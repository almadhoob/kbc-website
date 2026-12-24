# Khaleeji Bavarian (الخليجي البافاري) — Web Design System

A cultural design system uniting **Bahraini/GCC heritage** (Al-Sadu weaving, pearl motifs, Islamic geometry, Kufic typography) with **Bavarian craft** (the sky-blue and white *Rauten* lozenge pattern, bold crimson framing).

---

## 1. Brand Essence & Tone
* **Identity:** A cultural community first, football fanclub second—rooted in Bahrain and welcoming across the GCC.
* **Tone:** Contemporary museum meets warm *majlis*. Editorial, refined, geometric, and proud without relying on sports clichés.
* **Core Visual Metaphor:** Architectural tilework bridging Munich and Manama.

---

## 2. Color Palette

All web colors are sampled directly from the **Al-Sadu Bavarian Tile** emblem to ensure strict visual harmony across print, merch, and digital.

| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| `--color-crimson` | `#C81E2B` | Primary brand color. Hero backgrounds, primary buttons, footer, emblem rings, active nav states. |
| `--color-bavarian-blue` | `#1C6EB3` | Heritage accent. Interactive highlights, secondary badges, lozenge dividers, links. |
| `--color-pearl-white` | `#FAF9F6` | Main canvas background (warm pearl, never harsh pure `#FFFFFF`). Clean typography on crimson. |
| `--color-sandstone-gold` | `#D4A339` | Cultural accent. Hairline borders, dotted dividers, *Rub el Hizb* icons, hover outlines, timestamps. |
| `--color-charcoal-ink` | `#1E1B18` | Body text and headings on pearl backgrounds for high-contrast readability (WCAG AA+). |
| `--color-deep-garnet` | `#8E131D` | Pressed/hover states for crimson buttons and subtle dark overlays. |

---

## 3. Typography (Bilingual Pairing)

The emblem pairs a crisp, wide geometric Latin sans-serif with a bold, modern Kufic-inspired Arabic face. Maintain full **RTL (Right-to-Left)** support when toggling between English and Arabic.

### English (LTR)
* **Display / Headings:** `Montserrat` or `Plus Jakarta Sans` (Weights: `600`, `700`) — uppercase with generous letter-spacing (`+0.08em` to `+0.14em`) to echo the emblem's outer ring.
* **Body Copy:** `Inter` or `DM Sans` (Weights: `400`, `500`) — clean, legible neutral sans.

### Arabic (RTL)
* **Display / Headings:** `Kufam` or `Reem Kufi` (Weights: `600`, `700`) — mirrors the geometric, angular rhythm of the emblem's *الخليجي البافاري* lettering.
* **Body Copy:** `IBM Plex Sans Arabic` or `Tajawal` (Weights: `400`, `500`) — balanced proportions alongside English body copy.

### Type Scale
| Element | Desktop Size | Mobile Size | Tracking |
| :--- | :--- | :--- | :--- |
| `H1` (Hero) | `3.5rem` (56px) | `2.25rem` (36px) | `0.10em` |
| `H2` (Section) | `2.25rem` (36px) | `1.75rem` (28px) | `0.06em` |
| `H3` (Card Title) | `1.25rem` (20px) | `1.125rem` (18px) | `0.04em` |
| `Body` | `1rem` (16px) | `0.95rem` (15px) | `0` |
| `Micro / Meta` | `0.75rem` (12px) | `0.75rem` (12px) | `0.15em` |

---

## 4. Signature Graphic Elements & Motifs

Reuse these emblem elements consistently as UI primitives rather than decorative clutter:

### A. The *Rub el Hizb* (8-Pointed Star)
* **Usage:** Section dividers, bullet markers, loading spinners, language toggle icon, and event date badges.
* **Color:** Sandstone Gold (`#D4A339`) on crimson or pearl surfaces.

### B. Al-Sadu & Bavarian Lozenge Borders
* **Usage:** Thin decorative horizontal strips separating major page sections (e.g., between the Hero and Upcoming Gatherings).
* **Pattern:** Alternating diagonal sky-blue/white *Rauten* diamonds framed by sandstone gold hairlines.
* **Rule:** Keep opacity subtle (`10%–20%`) if used as a background watermark so text stays crisp.

### C. Dotted Gold Rings
* **Usage:** Inspired by the beaded inner circle around the pearl and the outer crimson edge. Use `border: 2px dotted #D4A339` for member avatars, circular buttons, and featured photo frames.

### D. The Gulf Pearl
* **Usage:** Subtle radial-gradient circular node used for timeline markers, pagination dots, and card corner pins.

---

## 5. Layout & UI Components

### Navigation Bar
* Sticky top bar in `--color-pearl-white` with a `1px` bottom border in `--color-sandstone-gold`.
* Left: Compact icon version of the emblem + bilingual wordmark.
* Right: Navigation links (`Gatherings`, `Journal`, `Gallery`, `Membership`) + crisp `EN / عربي` toggle pill.

### Buttons
* **Primary Button:** Crimson background (`#C81E2B`), Pearl text (`#FAF9F6`), sharp or subtle `4px` corners, uppercase tracked label. Hover shifts to `--color-deep-garnet` with a `1px` gold border.
* **Secondary Button:** Transparent background, `1.5px` solid `--color-sandstone-gold` border, `--color-crimson` or `--color-pearl-white` text depending on surface.

### Cards (Events, Essays, Merch)
* Background: Pure warm white (`#FFFFFF`) on the `--color-pearl-white` canvas.
* Border: `1px solid rgba(212, 163, 57, 0.35)` (muted gold).
* Corner detail: Tiny 8-pointed star badge or `BAHRAIN • 2026` style micro-label in the top corner.

---

## 6. CSS Custom Properties (Starter Tokens)

```css
:root {
  /* Colors */
  --color-crimson: #C81E2B;
  --color-deep-garnet: #8E131D;
  --color-bavarian-blue: #1C6EB3;
  --color-pearl-white: #FAF9F6;
  --color-sandstone-gold: #D4A339;
  --color-charcoal-ink: #1E1B18;

  /* Typography */
  --font-en-display: 'Montserrat', sans-serif;
  --font-en-body: 'Inter', sans-serif;
  --font-ar-display: 'Kufam', sans-serif;
  --font-ar-body: 'IBM Plex Sans Arabic', sans-serif;

  /* Radii & Borders */
  --radius-card: 6px;
  --radius-pill: 9999px;
  --border-gold: 1px solid var(--color-sandstone-gold);
  --border-dotted-gold: 2px dotted var(--color-sandstone-gold);

  /* Spacing */
  --space-section: 5rem;
  --space-container: 1200px;
}
```

---

## 7. Do's & Don'ts
* **Do** use generous whitespace so the geometric tilework and gold accents feel curated like a cultural gallery.
* **Do** pair every major English heading or section label with its Arabic counterpart where appropriate.
* **Do** keep the standalone **Khaleeji Bavarian** emblem separated from any official FC Bayern crest if you register as an official fanclub later.
* **Don't** overuse heavy drop shadows—rely on flat color blocks, gold hairlines, and clean geometry.
* **Don't** shrink the full detailed emblem below `48px` on mobile; use the simplified *Rub el Hizb* star + pearl mark for favicons and small icons.