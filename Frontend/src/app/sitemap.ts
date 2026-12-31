import type { MetadataRoute } from "next";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://lampaizderzak.pl").replace(/\/+$/, "");
const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://bmwapi.appadvent.in").replace(/\/+$/, "");

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/products`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/vin-verification`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/news`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/inquiry`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact-us`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/global-presence`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-service`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const dynamicRoutes: MetadataRoute.Sitemap = [];

  try {
    const prodRes = await fetch(`${API_URL}/api/product?page=1&limit=2000`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (prodRes.ok) {
      const prodJson = await prodRes.json();
      const products = Array.isArray(prodJson?.data) ? prodJson.data : [];
      for (const p of products) {
        if (!p?.id) continue;
        dynamicRoutes.push({
          url: `${SITE_URL}/products/${p.id}`,
          lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
          changeFrequency: "weekly",
          priority: 0.8,
        });
      }
    }
  } catch {
    // Gracefully fall back to static routes if backend API is unreachable at build time
  }

  try {
    const blogRes = await fetch(`${API_URL}/api/blog/blogs?page=1&limit=200`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (blogRes.ok) {
      const blogJson = await blogRes.json();
      const blogs = Array.isArray(blogJson?.data) ? blogJson.data : [];
      for (const b of blogs) {
        if (!b?.id) continue;
        dynamicRoutes.push({
          url: `${SITE_URL}/news/${b.id}`,
          lastModified: b.publishedDate ? new Date(b.publishedDate) : now,
          changeFrequency: "monthly",
          priority: 0.6,
        });
      }
    }
  } catch {
    // Gracefully skip if unavailable
  }

  return [...staticRoutes, ...dynamicRoutes];
}
