# Portfolio

A modern single-page portfolio site with gradient backgrounds, smooth animations, and glassmorphism design — built with React, Vite, and Tailwind CSS v4.

## Features

- 🎨 **Creative UI:** Purple-pink gradient background, glass-effect cards, smooth animations
- 📱 **Fully responsive:** Mobile-first design with breakpoints for tablet and desktop
- ♿ **Accessible:** Semantic HTML, ARIA labels, keyboard navigation, sufficient contrast
- ⚡ **Fast:** Vite for instant HMR, optimized build for production
- 🎯 **Sections:** Hero, About, Skills (5 categories including Playwright, CI/CD), Projects (3 cards), Contact

## Setup

If `npm install` fails with a permission error on the cache, fix it once: `sudo chown -R $(whoami) ~/.npm`

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` (or the URL Vite shows).

## Build & deploy

```bash
npm run build
npm run preview   # local preview of build
```

**Deploy to Vercel (recommended):**
1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your repo.
3. Leave build settings as default (Vite auto-detected: `npm run build`, output `dist`).
4. Click **Deploy**. Your portfolio will be live at `https://your-project.vercel.app`.
5. Share the link; updates deploy automatically on every push.

## Customize

- **Hero**: Name and tagline in `src/components/Hero.jsx` (currently: Gopal Sharma)
- **About**: Update bio in `src/components/About.jsx`
- **Skills**: Add/remove skills in `src/components/Skills.jsx` (5 categories)
- **Projects**: Replace placeholder projects in `src/components/Projects.jsx` with your live demo and code URLs
- **Contact**: Set your email, LinkedIn, and GitHub in `src/components/Contact.jsx`

See `DESIGN.md` for detailed design system and component documentation.

## Tech Stack

- React 18 + Vite 6
- Tailwind CSS 4 (via @tailwindcss/vite)
- CSS animations, gradients, glassmorphism

## License

MIT — use this for your own portfolio!

