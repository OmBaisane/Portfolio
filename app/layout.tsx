import "./globals.css";
import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import { ThemeProvider } from "./components/ThemeProvider";

import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://portfolio-nine-phi-ry8fa70ws1.vercel.app";

const socialImage = {
  url: "/og-image.jpg",
  width: 1734,
  height: 907,
  alt: "Om Baisane — Full-Stack & AI Developer | Aurora Nexus",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Om Baisane",
  url: siteUrl,
  image: `${siteUrl}/images/om-baisane-portrait.webp`,
  jobTitle: "Full-Stack & AI Developer",
  description:
    "Full-Stack & AI Developer building modern web applications and AI-powered products.",
  sameAs: [
    "https://github.com/OmBaisane",
    "https://www.linkedin.com/in/om-baisane-b96625346",
  ],
  knowsAbout: [
    "Full-Stack Development",
    "Frontend Development",
    "Backend Development",
    "AI Application Development",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "PostgreSQL",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Om Baisane | Full-Stack & AI Developer",
    template: "%s | Om Baisane",
  },

  description:
    "Portfolio of Om Baisane — Full-Stack & AI Developer. Building modern web applications and AI-powered products.",

  keywords: [
    "Om Baisane",
    "Full Stack Developer",
    "AI Developer",
    "Frontend Developer",
    "Backend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
  ],

  authors: [{ name: "Om Baisane" }],
  creator: "Om Baisane",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Om Baisane | Full-Stack & AI Developer",
    description:
      "Build. Innovate. Create. Explore my projects and developer journey.",
    url: siteUrl,
    siteName: "Om Baisane Portfolio",
    locale: "en_US",
    type: "website",
    images: [socialImage],
  },

  twitter: {
    card: "summary_large_image",
    title: "Om Baisane | Full-Stack & AI Developer",
    description: "Build. Innovate. Create.",
    images: [socialImage],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`
          ${spaceGrotesk.variable}
          ${inter.variable}
          ${jetBrainsMono.variable}
          antialiased
        `}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />

        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

