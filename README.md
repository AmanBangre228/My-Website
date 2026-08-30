# Aman Bangre — Portfolio

A cinematic, WebGL-powered personal portfolio built with **Next.js 16**, **React 19**, **Three.js**, **GSAP**, and **Framer Motion**.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/awwwards)

---

## ✨ Features

- 🌐 **WebGL Scenes** — Procedural tree, wave, fire & image shaders via `@react-three/fiber`
- 🎞️ **GSAP Animations** — ScrollTrigger parallax, scroll reveals, magnetic buttons
- 🌊 **Lenis Smooth Scroll** — Synchronized with GSAP's ticker for zero-jitter scrolling
- 🎨 **Dynamic Theming** — 7 color themes switched on navigation
- 📬 **Contact Form** — Server Actions + Resend email API
- ⚡ **Optimized** — GPU-compositor hints, passive event listeners, reduced vertex geometry
- 🖱️ **Custom Cursor** — Lagless dot + trailing ring with RAF lerp
- 📱 **Responsive** — Works across all screen sizes

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A [Resend](https://resend.com) account for the contact form

### Local Development

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/awwwards.git
cd awwwards

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your RESEND_API_KEY

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

---

## 🔧 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🌍 Deployment (Vercel)

This project is optimized for **Vercel** deployment with Server Actions.

### One-click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/awwwards)

### Manual Deploy

1. Push your code to GitHub
2. Import the repository on [vercel.com/new](https://vercel.com/new)
3. Add your environment variable in **Settings → Environment Variables**:
   - `RESEND_API_KEY` — your Resend API key
4. Click **Deploy** ✅

> **Note:** The contact form uses Next.js Server Actions and requires the Vercel Node.js runtime. Do not set `output: 'export'` in `next.config.ts`.

---

## 🗂️ Project Structure

```
src/
├── app/                  # Next.js App Router (pages, layouts, server actions)
│   ├── actions/          # Server Actions (contact form)
│   ├── about/            # About page
│   ├── contact/          # Contact page
│   └── work/             # Work/projects page
├── components/
│   ├── canvas/           # Three.js WebGL scenes
│   ├── layout/           # Navigation, Footer
│   ├── providers/        # ThemeProvider, SmoothScrollProvider, PageTransition
│   ├── sections/         # Hero, FeaturedWork, AboutTeaser, Marquee, ProjectCard
│   └── ui/               # CustomCursor, MagneticButton, Reveal
├── hooks/                # useParallax, useScrollReveal
├── lib/                  # Animation presets (GSAP)
└── styles/               # globals.css, themes.css, typography.css
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 |
| 3D / WebGL | Three.js + `@react-three/fiber` + `@react-three/drei` |
| Post-processing | `@react-three/postprocessing` (Bloom) |
| Animation | GSAP 3 + ScrollTrigger + Framer Motion |
| Smooth Scroll | Lenis |
| Email | Resend |
| Styling | Vanilla CSS (CSS Modules + global design tokens) |
| Fonts | Google Fonts via `next/font` (self-hosted) |
| Deployment | Vercel |

---

## 📄 License

MIT — feel free to use as inspiration. Please don't deploy it as-is as your own portfolio.
