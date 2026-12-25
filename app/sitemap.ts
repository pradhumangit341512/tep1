import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";
import { tabs } from "@/lib/menu";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((l) => l.href), ...tabs.map((c) => "/menu/" + c.id)].map(
    (path) => ({ url: site.url + path }),
  );
}
