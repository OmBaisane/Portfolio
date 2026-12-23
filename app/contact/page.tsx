import type { Metadata } from "next";
import Contact from "../components/Contact";

export const metadata: Metadata = {
  title: "Contact | Om Baisane",
  description:
    "Get in touch with Om Baisane for freelance projects, collaborations and software development opportunities.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-20">
      <Contact />
    </main>
  );
}
