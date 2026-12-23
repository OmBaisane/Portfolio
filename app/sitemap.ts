import type { MetadataRoute } from "next";

const siteUrl = "https://portfolio-nine-phi-ry8fa70ws1.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/contact",
    "/resume",
    "/projects/pokedev-ai",
    "/projects/codesage-ai",
    "/projects/devpostify-nova",
    "/projects/neocart-nova",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.startsWith("/projects/") ? 0.8 : 0.7,
  }));
}
