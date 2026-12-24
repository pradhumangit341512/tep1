import Link from "next/link";
import { signatures } from "@/lib/menu";
import { dishPhotos } from "@/lib/dishPhotos";
import { AddButton } from "./AddButton";
import { DishImage } from "./DishImage";

export function Signature() {
  const photos = dishPhotos();
  return (
    <section className="wrap py-14 sm:py-16" id="favourites">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker mb-3 text-chilli">The bestseller list</p>
          <h2 className="display text-5xl sm:text-6xl">House favourites</h2>
        </div>
        <Link
          className="font-bold underline underline-offset-4 hover:text-chilli"
          href="/menu"
        >
          View full menu ↗
        </Link>
      </div>
      <ul className="faves">
        {signatures.map((item) => {
          const photo = photos[item.id];
          return (
            <li key={item.id}>
              <div className="dish-art">
                <DishImage
                  item={item}
                  photo={photo}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="display text-2xl">{item.name}</h3>
                <p className="mt-3 mb-6 text-sm">{item.line}</p>
                <div className="mt-auto flex items-center justify-between">
                  <strong className="text-xl">₹{item.price}</strong>
                  <AddButton item={item} />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
