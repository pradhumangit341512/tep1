import { dishes } from "@/lib/dishes";
import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";
import { tabs } from "@/lib/menu";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...nav.map((l) => l.href),
    ...tabs.map((c) => "/menu/" + c.id),
    ...dishes.map((d) => d.path),
  ].map((path) => ({ url: site.url + path }));
}
