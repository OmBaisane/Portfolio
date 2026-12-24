# Aurora Nexus — Om Baisane

**Build. Innovate. Create.**

A modern, responsive personal portfolio built to showcase my work, technical skills, development journey, and projects across full-stack and AI-powered development.

**Live Website:** https://portfolio-nine-phi-ry8fa70ws1.vercel.app

**Developer:** Om Baisane

---

## Overview

Aurora Nexus is my personal developer portfolio, designed with a modern visual identity, interactive experiences, and a responsive layout.

It brings together my featured projects, technical skills, professional journey, resume, and contact information in one place.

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

## Tech Stack

| Technology     | Purpose                                 |
| -------------- | --------------------------------------- |
| Next.js 16     | React framework and application routing |
| React 19       | UI development                          |
| TypeScript     | Type safety                             |
| Tailwind CSS 4 | Styling foundation                      |
| Framer Motion  | Animations and interactions             |
| Phosphor Icons | Interface icons                         |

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

### Installation

Clone the repository:

```bash
git clone https://github.com/OmBaisane/Portfolio.git
```

Navigate into the project:

```bash
cd Portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

## Available Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm run start` | Start the production server  |
| `npm run lint`  | Run ESLint                   |

## Deployment

The portfolio is deployed using **Vercel**.

Production URL:

https://portfolio-nine-phi-ry8fa70ws1.vercel.app

## Contact

- **Portfolio:** https://portfolio-nine-phi-ry8fa70ws1.vercel.app
- **GitHub:** https://github.com/OmBaisane
- **LinkedIn:** https://www.linkedin.com/in/om-baisane
- **Email:** ombaisane29@gmail.com

---

Built with curiosity, consistency, and a passion for creating meaningful digital experiences.
