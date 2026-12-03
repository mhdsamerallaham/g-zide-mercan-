import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://g-zide-mercan.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-02");
  return [
    { url: `${BASE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE_URL}/gizlilik-politikasi/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/kullanim-sartlari/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/cerez-politikasi/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
