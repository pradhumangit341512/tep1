import { dishPhotos } from "@/lib/dishPhotos";
import type { Metadata } from "next";
import { MenuExplorer } from "@/components/MenuExplorer";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  openGraph: {
    url: "/menu",
    title: "Menu | The Egg Press",
    images: ["/logo.png"],
  },
  title: "Menu",
  description:
    "The full Egg Press menu with prices: omelettes, tandoori specials, egg rolls, half fry, bhurji, pizzas, burgers, Maggi, thali combos and a pure-veg menu in Jagatpura, Jaipur.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHeader compact eyebrow="The Egg Press" title="Our menu">
        <p>Pick your dishes and order via WhatsApp.</p>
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
