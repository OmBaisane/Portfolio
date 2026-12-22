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

export const metadata: Metadata = {
  title: "Om Baisane | Full-Stack & AI Developer",
  description:
    "Portfolio of Om Baisane — Full-Stack & AI Developer. Building modern web applications and AI-powered products.",

  keywords: [
    "Om Baisane",
    "Full Stack Developer",
    "AI Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
  ],

  authors: [{ name: "Om Baisane" }],

  openGraph: {
    title: "Om Baisane | Full-Stack & AI Developer",
    description:
      "Build. Innovate. Create. Explore my projects and developer journey.",
    url: "https://portfolio-nine-phi-ry8fa70ws1.vercel.app",
    siteName: "Om Baisane Portfolio",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Om Baisane | Full-Stack & AI Developer",
    description: "Build. Innovate. Create.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${spaceGrotesk.variable}
          ${inter.variable}
          ${jetBrainsMono.variable}
          antialiased
        `}
      >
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
