# Aurora Nexus — Om Baisane

**Build. Innovate. Create.**

A modern, responsive personal portfolio showcasing my work, technical skills, development journey, and projects across full-stack and AI-powered development.

<p align="center">
  <a href="https://portfolio-nine-phi-ry8fa70ws1.vercel.app">Live Portfolio</a> ·
  <a href="https://github.com/OmBaisane">GitHub</a> ·
  <a href="https://www.linkedin.com/in/om-baisane">LinkedIn</a>
</p>

---

## Overview

**Aurora Nexus** is my personal developer portfolio, built to present my work, experience, and growth as a Full-Stack and AI Developer.

It brings together featured projects, technical skills, professional journey, resume, and contact information through a modern visual identity and interactive user experience.

The portfolio is designed to be responsive, accessible, and comfortable to explore across different devices.

## Features

- Responsive design for mobile, tablet, and desktop.
- Dark and light theme support.
- Interactive navigation and command palette.
- Animated section reveals and subtle motion effects.
- Project showcase with category filtering.
- Dedicated dynamic project case-study pages.
- About, Contact, and Resume pages.
- Resume PDF access.
- Keyboard-accessible interactions and visible focus states.
- Reduced-motion support.
- SEO metadata, sitemap, and robots configuration.
- Custom favicon and portfolio branding.
- Custom error and not-found pages.

## Featured Projects

The portfolio showcases selected projects across full-stack development and AI-powered applications, including:

- **DevPostify Nova** — Developer identity and portfolio platform.
- **NeoCart Nova** — Full-stack e-commerce application.
- **CodeSage AI** — AI-powered code review and project intelligence platform.
- **PokeDev AI** — AI-powered debugging assistant and gamified developer learning companion.
- **Shiv Fashion Store** — Client project for an online fashion store.

Each project is presented with its relevant details and case-study information.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application routing |
| React 19 | UI development |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling foundation |
| Framer Motion | Animations and interactions |
| Phosphor Icons | Interface icons |

## Project Structure

```text
Portfolio/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Journey.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── ResumeActions.tsx
│   │   ├── Reveal.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── Skills.tsx
│   │   └── ThemeProvider.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── resume/
│   │   └── page.tsx
│   ├── error.tsx
│   ├── global-error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── public/
│   ├── images/
│   ├── favicon.ico
│   ├── resume.pdf
│   └── project images
├── AGENTS.md
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/OmBaisane/Portfolio.git
```

### 2. Navigate into the Project

```bash
cd Portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the application in your browser:

http://localhost:3000

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Deployment

The portfolio is deployed using **Vercel**.

**Production URL:**  
https://portfolio-nine-phi-ry8fa70ws1.vercel.app

## Contact

- **Portfolio:** https://portfolio-nine-phi-ry8fa70ws1.vercel.app
- **GitHub:** https://github.com/OmBaisane
- **LinkedIn:** https://www.linkedin.com/in/om-baisane
- **Email:** ombaisane29@gmail.com

---

Built with curiosity, consistency, and a passion for creating meaningful digital experiences.
