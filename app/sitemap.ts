import type { MetadataRoute } from "next";
import { BRAND } from "../lib/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${BRAND.domain}`;
  const now = new Date();
  const routes: {
    path: string;
    priority: number;
    changeFreq: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "", priority: 1.0, changeFreq: "weekly" },
    { path: "/szolgaltatas", priority: 0.9, changeFreq: "monthly" },
    { path: "/csomagok", priority: 0.9, changeFreq: "monthly" },
    { path: "/garancia", priority: 0.8, changeFreq: "monthly" },
    { path: "/rolunk", priority: 0.7, changeFreq: "yearly" },
    { path: "/kapcsolat", priority: 0.7, changeFreq: "yearly" },
  ];
  return routes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFreq,
    priority: r.priority,
  }));
}
