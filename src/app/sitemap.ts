import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** Situs satu halaman: cukup satu entri. Tambahkan halaman baru di sini bila ada. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, changeFrequency: "monthly", priority: 1 }];
}
