import type { MetadataRoute } from "next";

const routes = ["", "/products", "/cart", "/checkout", "/orders", "/login", "/signup", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((route) => ({
    url: `https://example.com${route}`,
    lastModified: now,
  }));
}
