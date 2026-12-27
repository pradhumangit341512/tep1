import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { DishName } from "@/components/DishName";
import { DishImage } from "@/components/DishImage";
import { AddButton } from "@/components/AddButton";
import { tabs } from "@/lib/menu";
import { site } from "@/lib/site";
import { dishPhotos } from "@/lib/dishPhotos";
import { pageMetadata, sectionName } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return tabs.map((c) => ({ category: c.id }));
}

async function section({ params }: Props) {
  const { category } = await params;
  const group = tabs.find((c) => c.id === category);
  if (!group) notFound();
  return group;
}
export async function generateMetadata(props: Props) {
  const group = await section(props);
  const name = sectionName(group);
  const min = Math.min(...group.items.map((i) => i.price));
  return pageMetadata(
    "/menu/" + group.id,
    name + " in " + site.area,
    "See " +
      group.items.length +
      " " +
      name.toLowerCase() +
      " options from ₹" +
      min +
      " at The Egg Press in " +
      site.area +
      ". Compare prices and order for pickup or delivery via WhatsApp.",
  );
}

export default async function CategoryPage(props: Props) {
  const group = await section(props);
  const name = sectionName(group);
  const photos = dishPhotos();
  const crumbs = [
    ["Home", "/"],
    ["Menu", "/menu"],
    [name, "/menu/" + group.id],
  ];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(([name, path], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: site.url + path,
          })),
        }}
      />
      <PageHeader compact eyebrow={site.area} title={name}>
        <nav
          className="mb-3 flex flex-wrap gap-2 text-sm font-bold"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="underline">
            Home
          </Link>{" "}
          /{" "}
          <Link className="underline" href="/menu">
            Menu
          </Link>{" "}
          / {name}
        </nav>
        <p>
          {group.blurb} Add your picks to the cart and send your order on
          WhatsApp for pickup or delivery.
        </p>
      </PageHeader>
      <section className="wrap py-10">
        <h2 className="display mb-5 text-3xl">
          {group.items.length} dishes from ₹
          {Math.min(...group.items.map((i) => i.price))}
        </h2>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {group.items.map((item) => (
            <li key={item.id} className="menu-item">
              <DishImage
                item={item}
                photo={photos[item.id]}
                className="menu-picture"
              />
              <div className="min-w-0 flex-1">
                <DishName item={item} />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <strong>₹{item.price}</strong>
                  <AddButton item={item} />
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="my-5 text-sm">
          Illustrations are for reference. We confirm delivery charges on
          WhatsApp.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/menu" className="action">
            Full menu ↗
          </Link>
          <Link href="/contact" className="action secondary">
            Contact & directions
          </Link>
        </div>
      </section>
    </>
  );
}
