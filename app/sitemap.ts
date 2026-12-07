import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

const domain = "https://ebenezeroluwafemiportfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/projects",
    "/experience",
    "/credentials",
    "/music",
    "/resume",
    "/contact",
  ];

  const entries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${domain}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  for (const project of projects) {
    entries.push({
      url: `${domain}/projects/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
