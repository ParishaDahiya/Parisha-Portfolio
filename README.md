# Portfolio_Parisha

A premium, modern, responsive personal portfolio website for **Parisha** — Computer Science Engineering student (Batch 2027) focused on Software Development, AI, Full Stack Development, and Cloud Computing.

## Tech Stack

- **Next.js 15+** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — animations & scroll reveals
- **Lucide Icons**
- **React Three Fiber** — subtle 3D grid in hero
- **ShadCN-style UI** — Button, Badge, Card components
- **next-themes** — dark/light mode toggle

## Features

- Full-screen animated hero with typing effect & rotating titles
- About section with education timeline & stats
- Interactive skills showcase with animated bars
- Premium project cards with expand details
- Experience vertical timeline
- Glassmorphism certification cards
- Leadership & achievements section
- Interactive tech journey roadmap
- GitHub stats & LeetCode progress sections
- Current focus & recruiter CTA
- Contact form with social links
- Mouse-follow spotlight, particles, gradient blobs
- Magnetic buttons & scroll animations
- SEO optimized metadata
- Fully responsive, mobile-first design

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone <your-repo-url>
cd parisha-portfolio
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Theme variables & utilities
│   ├── layout.tsx           # Root layout, SEO, providers
│   └── page.tsx             # Main page composition
├── components/
│   ├── effects/             # Particles, 3D grid, typing, etc.
│   ├── layout/              # Navbar, Footer, ThemeToggle
│   ├── sections/            # All portfolio sections
│   └── ui/                  # Reusable UI components
├── lib/
│   ├── data.ts              # Portfolio content & config
│   └── utils.ts             # cn() utility
└── providers/
    └── theme-provider.tsx   # Dark/light theme
public/
└── assets/                  # Profile & project placeholders
```

## Customization

1. **Profile photo** — Replace `public/assets/profile-placeholder.svg` with your photo
2. **Resume** — Add your PDF to `public/assets/resume.pdf`
3. **Content** — Edit `src/lib/data.ts` for all text, links, and project info
4. **Colors** — Update CSS variables in `src/app/globals.css`
5. **GitHub/LeetCode stats** — Update values in `data.ts` or integrate live APIs

## Deployment

Deploy easily on [Vercel](https://vercel.com):

```bash
npx vercel
```

## License

MIT — Built with ❤️ by Parisha
