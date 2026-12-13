# Sanjai V — Personal Developer Portfolio

Personal portfolio website built with React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons. Features an editorial ivory-and-charcoal design with responsive layouts, interactive project case notes, categorized technical skills, experience timeline, and downloadable resume PDF.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React & custom SVG brand icons

## Project Structure

```text
sanjai-portfolio/
├── public/
│   ├── Sanjai-V-Resume.pdf     # Downloadable resume PDF
│   ├── sanjai-portrait.jpg     # Profile portrait image
│   └── favicon.svg             # SV. monogram favicon
├── src/
│   ├── components/             # Modular UI sections & previews
│   ├── data/                   # Portfolio content & structured data
│   ├── types/                  # TypeScript interfaces
│   ├── App.tsx                 # Main layout & section observer
│   ├── index.css               # Tailwind theme & editorial utilities
│   └── main.tsx                # Application entry point
├── index.html                  # SEO metadata & Google Fonts
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+ (tested on Node.js v22)
- npm 9+

### Local Installation & Development

```bash
git clone https://github.com/sanjai03-code/sanjai-portfolio.git
cd sanjai-portfolio
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build & Lint

```bash
npm run build
npm run lint
npm run preview
```

## Deploying to Vercel

This project is ready for zero-config deployment on [Vercel](https://vercel.com/):

- **Framework Preset:** `Vite`
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Connect the GitHub repository `sanjai03-code/sanjai-portfolio` in the Vercel dashboard and click **Deploy**, or deploy from the CLI with `npx vercel --prod`.

## Contact

- **Email:** [sanjaivbs@gmail.com](mailto:sanjaivbs@gmail.com)
- **GitHub:** [github.com/sanjai03-code](https://github.com/sanjai03-code)
- **LinkedIn:** [linkedin.com/in/sanjaivbs](https://www.linkedin.com/in/sanjaivbs/)
