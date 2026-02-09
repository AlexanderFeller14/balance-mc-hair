import type { MetadataRoute } from "next";
import { company } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/leistungen", "/preise", "/ueber-uns", "/faq", "/kontakt", "/impressum", "/datenschutz"];
  const now = new Date();

  return pages.map((path) => ({
    url: new URL(path || "/", company.website).toString(),
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8
  }));
}
