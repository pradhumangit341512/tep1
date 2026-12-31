import { pageMetadata } from "@/lib/seo";
import { dishPhotos } from "@/lib/dishPhotos";

import Image from "next/image";
import Link from "next/link";
import { DishImage } from "@/components/DishImage";
import { categories } from "@/lib/menu";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { photos as curated } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata = pageMetadata(
  "/gallery",
  "Food Gallery in Jagatpura, Jaipur",
  "Browse dishes from The Egg Press in Jagatpura, Jaipur, including bread egg bhurji, masala eggs and a cheese burger. View the menu for prices.",
);

export default function Gallery() {
  const photos = [
    ...new Map(
      [...curated, ...Object.values(dishPhotos())].map((photo) => [
        photo.src,
        photo,
      ]),
    ).values(),
  ];
  return (
    <>
      <PageHeader eyebrow="Gallery" title="Eat with your eyes first." />
      <section className="mx-auto max-w-6xl px-5 py-10 sm:py-16">
        {photos.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {photos.map((p, i) => (
              <li key={p.src}>
                <Reveal delay={(i % 3) * 0.08}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={800}
                    height={800}
                    sizes="(min-width:1024px) 264px, 48vw"
                    className="aspect-square w-full rounded-2xl border-2 border-ink object-cover sm:rounded-3xl sm:border-4"
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <div>
            <h2 className="display text-4xl">The illustrated menu</h2>
            <p className="my-5">
              Explore our dishes by category or{" "}
              <a
                className="font-bold underline"
                target="_blank"
                rel="noreferrer"
                href={site.profileUrl}
              >
                see customer photos on Google ↗
              </a>
              .
            </p>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {categories
                .filter((c) => c.items.length)
                .map((c) => (
                  <li key={c.id}>
                    <Link
                      className="block overflow-hidden rounded-2xl border-2 bg-shell text-center font-bold hover:underline"
                      prefetch={false}
                      href={"/menu/" + c.id}
                    >
                      <DishImage
                        item={c.items[0]}
                        className="w-full border-b-2"
                      />
                      <span className="block p-3">{c.title}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        )}
        <Link href="/menu" className="action mt-8">
          See dishes and prices ↗
        </Link>
      </section>
    </>
  );
}
