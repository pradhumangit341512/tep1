import Image from "next/image";
import Link from "next/link";
import { photos } from "@/lib/photos";
import { Reveal } from "./Reveal";

// Home page food strip. Renders nothing until you add photos in lib/photos.ts.
export function PhotoStrip() {
  const show = photos.slice(0, 6);
  if (show.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-5 pt-20">
      <Reveal>
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-chilli">
          <Link href="/gallery" className="hover:underline">
            Explore the food gallery ↗
          </Link>
        </p>
      </Reveal>
      <ul className="mt-6 flex snap-x gap-4 overflow-x-auto pb-4 [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible lg:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
        {show.map((p) => (
          <li key={p.src} className="w-64 shrink-0 snap-start md:w-auto">
            <Image
              src={p.src}
              alt={p.alt}
              width={400}
              height={400}
              sizes="(min-width:1024px) 220px, 256px"
              className="aspect-square w-full rounded-3xl border-4 border-ink object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
