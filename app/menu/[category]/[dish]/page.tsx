import Link from "next/link";
import { notFound } from "next/navigation";
import { DishImage } from "@/components/DishImage";
import { AddButton } from "@/components/AddButton";
import { ShareDish } from "@/components/ShareDish";
import { JsonLd } from "@/components/JsonLd";
import { dishPhotos } from "@/lib/dishPhotos";
import { dishes, dishById } from "@/lib/dishes";
import { site, whatsappUrl } from "@/lib/site";
import { pageMetadata, sectionName } from "@/lib/seo";

type Props = { params: Promise<{ category: string; dish: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return dishes.map((d) => ({ category: d.group.id, dish: d.item.id }));
}
async function detail({ params }: Props) {
  const { category, dish } = await params;
  const data = dishById.get(dish);
  if (!data || data.group.id !== category) notFound();
  return data;
}
export async function generateMetadata(props: Props) {
  const { item, description, path } = await detail(props);
  const meta = pageMetadata(
    path,
    item.name + " · ₹" + item.price + " in " + site.area,
    item.name +
      " · ₹" +
      item.price +
      " at The Egg Press, Jagatpura. " +
      description,
  );
  const photo = dishPhotos()[item.id];
  if (photo) {
    const images = [site.url + photo.src];
    return {
      ...meta,
      openGraph: { ...meta.openGraph, images },
      twitter: { ...meta.twitter, images },
    };
  }
  return meta;
}
export default async function DishPage(props: Props) {
  const { group, item, path, description } = await detail(props);
  const photo = dishPhotos()[item.id];
  const related = dishes
    .filter((d) => d.group === group && d.item.id !== item.id)
    .slice(0, 3);
  const crumbs = [
    ["Home", "/"],
    ["Menu", "/menu"],
    [sectionName(group), "/menu/" + group.id],
    [item.name, path],
  ];
  return (
    <article className="wrap py-10 md:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(([name, url], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: site.url + url,
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MenuItem",
          "@id": site.url + path + "#dish",
          url: site.url + path,
          name: item.name,
          description,
          ...(photo ? { image: site.url + photo.src } : {}),
          offers: {
            "@type": "Offer",
            price: item.price,
            priceCurrency: "INR",
            url: site.url + path,
            seller: { "@id": site.url + "/#restaurant" },
          },
        }}
      />
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap gap-3 text-sm font-bold"
      >
        {crumbs.slice(0, -1).map(([title, url]) => (
          <Link className="underline" key={url} href={url}>
            {title}
          </Link>
        ))}
      </nav>
      <div className="grid items-center gap-8 md:grid-cols-2">
        <figure>
          <DishImage
            item={item}
            photo={photo}
            className="w-full rounded-3xl bg-yolk"
          />
          {!photo && (
            <figcaption className="mt-2 text-xs">
              Menu illustration. Presentation may vary.
            </figcaption>
          )}
        </figure>
        <div>
          <div className="kicker">{site.area}</div>
          <h1 className="display my-4 text-4xl md:text-6xl">{item.name}</h1>
          <p className="text-lg">{description}</p>
          <div className="my-6 flex flex-wrap items-center gap-5">
            <strong className="text-3xl">₹{item.price}</strong>
            <AddButton item={item} />
            <ShareDish item={item} />
          </div>
          <a
            className="action"
            href={whatsappUrl(
              "Hi The Egg Press, I'd like to order 1 × " +
                item.name +
                " (₹" +
                item.price +
                "). Please confirm availability and pickup time.",
            )}
          >
            Order on WhatsApp ↗
          </a>
          <p className="mt-6">{site.fullAddress}</p>
          {site.hours && <p>{site.hours}</p>}
          <a className="font-bold underline" href={site.directionsUrl}>
            Get directions ↗
          </a>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="display text-3xl">More from {group.title}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {related.map((d) => (
              <Link
                key={d.path}
                className="rounded-2xl border-2 border-ink p-4 font-bold hover:bg-yolk"
                href={d.path}
              >
                {d.item.name} · ₹{d.item.price} ↗
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
