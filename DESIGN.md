# Portfolio - Enhanced UI

## Overview

A modern, single-page portfolio with gradient backgrounds, smooth animations, and professional design — built with React, Vite, and Tailwind CSS v4.

## Design Features

### Color Palette
- **Background:** Purple-pink gradient (`#667eea → #764ba2 → #f093fb`)
- **Accents:** Purple-pink gradients throughout
- **Cards:** Semi-transparent white with glassmorphism (backdrop blur)
- **Text:** White on gradient background, slate/purple on cards

### Animations
- **Fade-in-up:** Sections animate on load with staggered delays
- **Hover effects:** Scale transforms, shadow transitions, gradient shifts
- **Nav underline:** Animated bottom border on desktop links
- **Mobile menu:** Smooth height/opacity transition

### Components

#### Hero
- Large gradient text for name
- Dual CTAs with arrow icon and scale hover
- Emphasizes React, Node.js, automation, CI/CD

#### Nav
- Glass-effect header with backdrop blur
- Underline hover animation on desktop
- Slide-in mobile menu

#### About
- Glass card with rounded corners
- Highlights frontend focus, Playwright, CI/CD

#### Skills
- **5 categories:**
  1. Frontend (React, TypeScript, Tailwind, etc.)
  2. Backend & Tools (Node, Express, MongoDB, PostgreSQL)
  3. Testing & Automation (Playwright, Jest, E2E, JS Automation)
  4. DevOps & CI/CD (GitHub Actions, Docker, CI/CD Pipelines, Git, Vercel, Railway)
  5. Best Practices (Accessibility, Performance, SEO, Code Review)
- Checkmark icons for each skill
- Staggered fade-in animation

#### Projects
- 3 cards with colored gradient top borders
- Icons in Live/Code buttons
- Hover: lift effect + shadow

#### Contact
- Email, LinkedIn, GitHub buttons
- Icons + gradient primary button

## Responsiveness

- Mobile-first design
- Breakpoints: `sm` (640px), `lg` (1024px)
- Flexible grids: 1 column → 2 → 3
- Touch-friendly buttons (min 44px tap targets)

## Accessibility

- Semantic HTML (`<section>`, `<nav>`, `<header>`)
- ARIA labels on mobile menu button
- Focus rings on all interactive elements
- Sufficient color contrast (white/purple on gradient)
- Keyboard navigation (smooth scroll, focus states)

## Next Steps

1. **Install dependencies:**
   ```bash
   npm install
   npm run dev
   ```

2. **Customize content:**
   - `Hero.jsx` → your name
   - `Contact.jsx` → email, LinkedIn, GitHub URLs
   - `Projects.jsx` → real project titles, descriptions, live/code links
   - `Skills.jsx` → add/remove skills as needed

3. **Deploy to Vercel:**
   - Connect GitHub repo
   - Auto-deploys on push
   - Custom domain optional

## File Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css          # Gradients, animations, utilities
│   └── components/
│       ├── Nav.jsx
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       └── Contact.jsx
└── README.md
```

## Technologies

- **React 18** — UI library
- **Vite 6** — Build tool
- **Tailwind CSS 4** — Styling (with @tailwindcss/vite plugin)
- **Vercel/Netlify** — Deployment

---

**Design philosophy:** Balance creativity with usability. The gradient background is bold but text remains readable; animations are smooth but not distracting; cards use glassmorphism for depth without clutter.
