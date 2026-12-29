import type { CaseStudyProject } from "@/app/types/case-study";

export const caseStudies = {
  "devpostify-nova": {
    title: "DevPostify Nova",
    category: "Full-Stack Developer Platform",
    description:
      "A full-stack developer publishing platform where developers can publish technical articles, build professional profiles, engage with the community, and discover valuable developer insights.",
    image: "/DevPostify-Nova.png",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Node.js",
      "Express 5",
      "MongoDB Atlas",
      "Mongoose",
      "Zod",
      "JWT Authentication",
      "Cloudinary",
    ],
    live: "https://dev-postify-nova.vercel.app",
    github: "https://github.com/OmBaisane/DevPostify-Nova",
    overview:
      "DevPostify Nova is a developer-focused publishing and identity platform that brings technical content creation, professional developer profiles, and community interaction into one application. It combines a Next.js frontend with a separate Express backend and MongoDB database.",
    purpose:
      "Developers need more than a place to publish articles. They also need a space to present their skills, share knowledge, discover useful technical content, and interact with other developers. DevPostify Nova brings these workflows together in one platform.",
    features: [
      {
        title: "Technical Publishing",
        description:
          "Create, edit, and manage technical articles with a Markdown editor, including support for private drafts.",
      },
      {
        title: "Developer Profiles",
        description:
          "Public profiles with developer bios, skills, specialties, and social links.",
      },
      {
        title: "Community Engagement",
        description:
          "Interact with published content through reactions and comments, with persistent notifications.",
      },
      {
        title: "Content Discovery",
        description:
          "Explore latest and top insights using search, categories, and tag-based filtering.",
      },
      {
        title: "Bookmarks",
        description:
          "Save useful technical posts and revisit bookmarked content.",
      },
      {
        title: "Media Management",
        description:
          "Use signed Cloudinary uploads for managing article-related media.",
      },
    ],
    implementation: [
      {
        title: "Frontend Application",
        description:
          "Next.js 16, React 19, TypeScript, and Tailwind CSS 4 power the user-facing application.",
      },
      {
        title: "Backend API",
        description:
          "A separate Node.js and Express 5 backend handles application APIs and server-side operations.",
      },
      {
        title: "Database Layer",
        description:
          "MongoDB Atlas and Mongoose provide persistent storage and data modeling.",
      },
      {
        title: "Authentication & Validation",
        description:
          "JWT-based authentication with HttpOnly cookies and Zod validation support secure, structured workflows.",
      },
      {
        title: "Content & Media",
        description:
          "Markdown rendering with GitHub Flavored Markdown support, syntax highlighting, and signed Cloudinary media uploads.",
      },
    ],
    engineeringHighlights: [
      "Decoupled frontend and backend architecture.",
      "Cross-domain authentication using HttpOnly cookies.",
      "Structured request validation with Zod.",
      "API protection using Helmet, origin verification, and rate limiting.",
      "Markdown-based technical content with code syntax highlighting.",
      "Persistent community interactions and notifications.",
    ],
    status:
      "Version 1.1 completed. The project is currently frozen in its completed state.",
  },

  "neocart-nova": {
    title: "NeoCart Nova",
    category: "Full-Stack E-Commerce Platform",
    description:
      "A full-stack e-commerce application featuring a responsive storefront, secure authentication, persistent shopping cart, stock-aware checkout, order management, product reviews, and a dedicated admin portal.",
    image: "/NeoCart-Nova.png",
    technologies: [
      "Next.js 16",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Axios",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Zod",
      "JWT Authentication",
    ],
    live: "https://neo-cart-nova.vercel.app",
    github: "https://github.com/OmBaisane/NeoCart-Nova",
    overview:
      "NeoCart Nova is a full-stack e-commerce platform designed to bring product discovery, shopping, order management, and administrative operations into one application. It combines a Next.js frontend with an Express backend and MongoDB database.",
    purpose:
      "An e-commerce application needs more than a product catalogue. It must coordinate customer authentication, cart management, inventory availability, checkout, and order processing. NeoCart Nova brings these essential workflows together with dedicated experiences for customers and administrators.",
    features: [
      {
        title: "Product Discovery",
        description:
          "Browse the product catalogue and explore products through search, filtering, and product detail pages.",
      },
      {
        title: "Authentication",
        description:
          "JWT-based authentication using secure HttpOnly cookies for protected application workflows.",
      },
      {
        title: "Shopping Cart",
        description:
          "Persistent cart functionality with server-side validation of product prices and stock availability.",
      },
      {
        title: "Checkout & Orders",
        description:
          "Cash on Delivery checkout with order creation, order history, and cancellation workflows.",
      },
      {
        title: "Reviews & Ratings",
        description:
          "Product review and rating functionality to support customer feedback.",
      },
      {
        title: "Admin Portal",
        description:
          "Dedicated administrative workflows for product, inventory, and order management.",
      },
    ],
    implementation: [
      {
        title: "Frontend Application",
        description:
          "Next.js 16, React, TypeScript, and Tailwind CSS provide the storefront and application interface.",
      },
      {
        title: "Data Fetching & API Integration",
        description:
          "TanStack Query and Axios support server-state management and communication with the backend API.",
      },
      {
        title: "Backend API",
        description:
          "Node.js and Express.js handle application endpoints and business logic.",
      },
      {
        title: "Database & Data Modeling",
        description:
          "MongoDB and Mongoose provide persistent data storage and schema-based data modeling.",
      },
      {
        title: "Validation & Authentication",
        description:
          "Zod validation and JWT-based authentication with HttpOnly cookies support structured and protected workflows.",
      },
      {
        title: "Order & Inventory Integrity",
        description:
          "Server-side price and stock validation, combined with MongoDB transactions for order-related operations.",
      },
    ],
    engineeringHighlights: [
      "Separated frontend and backend application architecture.",
      "Secure authentication using JWT and HttpOnly cookies.",
      "Server-side cart price and stock validation.",
      "Transaction-based order creation and cancellation.",
      "Dedicated customer and administrator workflows.",
      "Structured request validation using Zod.",
    ],
    status:
      "The core application has been implemented and deployed. Complete production end-to-end verification of all workflows remains pending.",
  },

  "codesage-ai": {
    title: "CodeSage AI",
    category: "Full-Stack AI Code Review Platform",
    description:
      "An AI-powered code review platform that helps developers analyze projects, identify code issues and understand improvements through structured AI-driven reviews.",
    image: "/CodeSage-AI.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Groq AI",
    ],
    live: "https://code-sage-ai-psi.vercel.app",
    github: "https://github.com/OmBaisane/CodeSage-AI",

    overview:
      "CodeSage AI is a full-stack AI-powered code review platform designed to help developers understand and improve their code. Users can create projects, manage source files, upload ZIP archives and request AI-powered code reviews. The platform also includes an administrative dashboard for managing users and monitoring platform activity.",

    purpose:
      "The goal was to build a practical AI application that goes beyond a basic chatbot by combining project management, code analysis, review history and administrative controls in a structured developer-focused platform.",

    features: [
      {
        title: "Project Management",
        description:
          "Create, edit and delete projects while organizing source files and managing project content.",
      },
      {
        title: "File & ZIP Uploads",
        description:
          "Upload individual files or ZIP archives to bring project source code into the review workflow.",
      },
      {
        title: "AI-Powered Code Reviews",
        description:
          "Request asynchronous AI code reviews and receive structured analysis covering correctness, security, reliability, maintainability and performance.",
      },
      {
        title: "Review History",
        description:
          "Access previous code reviews and their results to revisit analysis and track findings.",
      },
      {
        title: "Secure Authentication",
        description:
          "Use cookie-based session authentication to protect access to platform features.",
      },
      {
        title: "Admin Dashboard",
        description:
          "Manage users, account statuses and roles, with audit logs for administrative activity.",
      },
    ],

    implementation: [
      {
        title: "Frontend Architecture",
        description:
          "Built the application interface using Next.js, React, TypeScript and Tailwind CSS.",
      },
      {
        title: "Backend Architecture",
        description:
          "Developed a separate NestJS backend with structured APIs and modular application architecture.",
      },
      {
        title: "Database & ORM",
        description:
          "Used PostgreSQL for persistent data storage and Prisma ORM for database access and management.",
      },
      {
        title: "AI Integration",
        description:
          "Integrated Groq AI to power code review analysis and generate structured review results.",
      },
      {
        title: "Authentication & Authorization",
        description:
          "Implemented cookie-based sessions and role-based access controls for protected user and administrative functionality.",
      },
    ],

    engineeringHighlights: [
      "Designed a separate frontend and backend architecture using Next.js and NestJS.",
      "Integrated asynchronous AI-powered code review workflows.",
      "Implemented project and source-file management, including ZIP uploads.",
      "Used PostgreSQL with Prisma for structured database operations.",
      "Applied validation and secure session-based authentication.",
      "Built administrative user management and audit logging functionality.",
    ],

    status: "Completed",
  },

  "pokedev-ai": {
    title: "PokeDev AI",
    category: "AI Coding Assistant & Gamified Learning Platform",
    description:
      "An AI-powered coding assistant that combines intelligent debugging, coding challenges and Pokémon-inspired gamification to make developer learning more engaging.",
    image: "/PokeDev-AI.png",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Groq AI",
    ],
    live: "https://poke-dev-ai.vercel.app",
    github: "https://github.com/OmBaisane/PokeDev-AI",

    overview:
      "PokeDev AI is an AI-powered developer platform that combines code debugging assistance with a gamified learning experience. Developers can analyze code, explore coding challenges, earn XP, unlock achievements and evolve their Pokémon companions as they progress.",

    purpose:
      "The goal was to create a developer-focused platform that makes coding practice more engaging by combining practical AI assistance with game-inspired progression, rewards and interactive experiences.",

    features: [
      {
        title: "AI Debug Lab",
        description:
          "Analyze and debug JavaScript, TypeScript and Python code with AI-powered explanations and assistance.",
      },
      {
        title: "Analysis History",
        description:
          "Save and revisit previous code analysis results to keep track of debugging sessions.",
      },
      {
        title: "Coding Challenges",
        description:
          "Practice programming through coding challenges with three difficulty levels.",
      },
      {
        title: "XP & Level Progression",
        description:
          "Earn experience points and progress through levels by participating in platform activities.",
      },
      {
        title: "Pokémon Companion Evolution",
        description:
          "Progress alongside an evolving Pokémon companion as you earn XP and advance through the experience.",
      },
      {
        title: "Weekly Quests",
        description:
          "Complete weekly quests and earn XP rewards to encourage consistent coding practice.",
      },
      {
        title: "Achievements & Badges",
        description:
          "Unlock achievements and collectible badges with different rarity levels.",
      },
      {
        title: "Developer Statistics",
        description:
          "Track progression and coding activity through developer statistics and activity insights.",
      },
    ],

    implementation: [
      {
        title: "Frontend Architecture",
        description:
          "Built the application using Next.js 16, React 19 and TypeScript, with Tailwind CSS 4 for styling.",
      },
      {
        title: "Database Architecture",
        description:
          "Used MongoDB and Mongoose to manage application data and developer progression.",
      },
      {
        title: "AI Integration",
        description:
          "Integrated the Groq SDK and GPT-OSS-20B model for AI-powered code analysis and debugging assistance.",
      },
      {
        title: "Authentication & Security",
        description:
          "Implemented Argon2 password hashing and HTTP-only cookie-based sessions with hashed session tokens.",
      },
      {
        title: "Validation & Rate Limiting",
        description:
          "Used Zod for data validation and Upstash Redis for rate-limiting support.",
      },
      {
        title: "Gamification System",
        description:
          "Combined XP progression, levels, quests, achievements and Pokémon companion evolution into the developer experience.",
      },
    ],

    engineeringHighlights: [
      "Integrated AI-powered debugging assistance for three programming languages.",
      "Implemented secure authentication using Argon2 and HTTP-only cookies.",
      "Designed a gamified progression system with XP, levels and achievements.",
      "Built a Pokémon companion evolution experience tied to developer progression.",
      "Integrated Upstash Redis for rate-limiting support.",
      "Combined coding challenges and AI assistance in one developer-focused platform.",
    ],

    status: "Completed",
  },
} satisfies Record<string, CaseStudyProject>;

export type ProjectSlug = keyof typeof caseStudies;
