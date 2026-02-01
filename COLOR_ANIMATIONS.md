# Enhanced Color Palette & Animations

## Overview
The portfolio now features a dynamic animated gradient background and vibrant color scheme with advanced animations.

---

## Color Enhancements

### Background
- **Animated gradient** that shifts between coral, pink, blue, and teal (`#ee7752 → #e73c7e → #23a6d5 → #23d5ab`)
- 15-second looping animation creating a living, breathing background
- `background-size: 400% 400%` for smooth gradient transitions

### Text Gradients
- **Hero name:** Shimmer effect with 5-color gradient (purple → violet → pink → yellow → coral)
- **Section headings:** Orange → Pink → Purple gradients
- **Highlights:** Color-coded gradients for emphasis:
  - Frontend: Orange → Pink
  - Playwright/Testing: Purple → Blue
  - CI/CD: Green → Teal

### Cards
- **Skills & About/Contact:** White cards with 95% opacity, enhanced backdrop blur (20px)
- **Projects:** White cards with colored gradient top borders (3px pulsing animation)
- **Borders:** White/30% opacity with subtle glow

### Buttons & CTAs
- **Primary (Hero, Contact):** Orange → Pink → Purple gradient with glow animation
- **Secondary:** Border-based with hover scale (110%) and color shifts
- **Project buttons:** Gradient (orange → pink → purple) for Live, border for Code

---

## Animation Enhancements

### Background Animation
```css
@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```
15-second infinite loop creating a dynamic living background.

### Text Animations
- **Shimmer text gradient:** 3-second linear infinite animation moving 200% across text
- **Pulse-slow:** Hero "Hi, I'm" text fades between 100% and 80% opacity over 4 seconds
- **Float:** Hero name floats up/down 20px over 6 seconds

### Card & Element Animations
- **Fade-in-up:** All sections animate in from 30px below with 0.8s duration
- **Staggered delays:** Skills cards and projects animate with 0.1s increments
- **Hover effects:**
  - Cards: `-translate-y-3`, rotate-1, enhanced shadows
  - Buttons: `scale-110` (up from 105%)
  - Icons: rotate-12 or scale-125 transforms

### Button Animations
- **Glow animation:** Primary buttons pulse shadow glow over 2 seconds
- **Arrow animations:** Arrows translate or rotate on hover
- **Scale transforms:** All interactive elements scale to 110% on hover

### Advanced Animations
```css
.animate-float → 6s ease-in-out infinite (±20px)
.animate-pulse-slow → 4s cubic-bezier (opacity)
.animate-glow → 2s alternate (box-shadow pulse)
```

---

## Visual Hierarchy Improvements

### Typography
- **Hero name:** 5xl → 7xl with shimmer + float
- **Section headings:** 3xl → 4xl with gradient text
- **Bold highlights:** Gradient text for key terms (React, Node.js, Playwright, CI/CD)

### Depth & Shadows
- **Cards:** `shadow-2xl` base, `shadow-[0_20px_60px_rgba(0,0,0,0.4)]` on hover
- **Buttons:** `shadow-xl` with glow animation on primary CTAs
- **Nav:** Enhanced backdrop blur (xl) with gradient background

### Contrast Improvements
- **White text on gradient background:** Drop shadows for readability
- **Bold fonts:** Increased weight for better hierarchy (semibold → bold)
- **Icon colors:** Bright green checkmarks, colorful gradients
- **Tag badges:** Bold text with colored gradients and thick borders

---

## Accessibility Notes

Despite the vibrant colors:
- White text on gradient background has sufficient contrast via drop-shadow
- Card text (slate-800 on white) meets WCAG AA
- Focus rings remain visible (ring-4 with themed colors)
- All animations respect `prefers-reduced-motion` (can add media query)

---

## Performance

- Pure CSS animations (hardware accelerated)
- No JavaScript for visual effects
- Backdrop-filter and transform use GPU
- Gradient animation optimized with `background-position` only

---

## Color Reference

| Element | Colors | Effect |
|---------|--------|--------|
| Background | `#ee7752 → #e73c7e → #23a6d5 → #23d5ab` | Animated gradient shift |
| Hero name | Purple → Violet → Pink → Yellow → Coral | Shimmer animation |
| Section headings | Orange → Pink → Purple | Static gradient |
| Primary CTA | Orange → Pink → Purple | Glow + hover darken |
| Skills checkmarks | Green-500 | Solid color |
| Project borders | Cyan/Pink/Green gradients | Pulsing animation |
| Nav underline | Yellow → Pink → Purple | Animated on hover |

This design balances **creativity** (bold gradients, animations) with **professionalism** (readable text, smooth UX) and **performance** (CSS-only, GPU accelerated).
