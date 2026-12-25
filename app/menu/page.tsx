import { JsonLd } from "@/components/JsonLd";
import { menuSchema } from "@/lib/seo";
import { pageMetadata } from "@/lib/seo";
import { dishPhotos } from "@/lib/dishPhotos";

import { MenuExplorer } from "@/components/MenuExplorer";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata = pageMetadata(
  "/menu",
  "Egg Menu & Prices in Jagatpura, Jaipur",
  "Compare prices for omelettes, half fry, boiled eggs, egg rolls, tandoori bhurji and thalis at The Egg Press. Order in Jagatpura, Jaipur on WhatsApp.",
);

export default function MenuPage() {
  return (
    <>
      <JsonLd data={menuSchema} />
      <PageHeader compact eyebrow="The Egg Press" title="Egg & veg menu">
        <p>Order from The Egg Press in {site.area} via WhatsApp.</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold">
          <a
            href={site.menuPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-2 border-ink bg-shell px-5 py-2.5"
          >
            View menu PDF
          </a>
          <a
            href={site.menuPdf}
            download="The-Egg-Press-Menu.pdf"
            className="rounded-full bg-ink px-5 py-2.5 text-yolk"
          >
            Download PDF
          </a>
        </div>
      </PageHeader>
      <p className="wrap pt-4 text-xs font-semibold">
        Menu illustrations are for reference. Presentation may vary.
      </p>
      <MenuExplorer photos={dishPhotos()} />
    </>
  );
}
