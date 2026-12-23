import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://portfolio-nine-phi-ry8fa70ws1.vercel.app/sitemap.xml",
  };
}
