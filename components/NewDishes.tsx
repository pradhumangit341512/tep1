import Link from "next/link";
import { newDishes } from "@/lib/menu";
import { dishPhotos } from "@/lib/dishPhotos";
import { AddButton } from "./AddButton";
import { DishImage } from "./DishImage";
import { ShareDish } from "./ShareDish";

export function NewDishes() {
  if (!newDishes.length) return null;
  const photos = dishPhotos();
  return (
    <section className="launch" id="fresh">
      <div className="wrap launch-grid">
        <div className="launch-intro">
          <p className="kicker">✳ Fresh off the tawa</p>
          <h2 className="display">
            New on <br />
            the menu.
          </h2>
          <Link
            href="/menu#new"
            className="font-bold underline underline-offset-4"
          >
            See all new dishes ↗
          </Link>
        </div>
        {newDishes.slice(0, 2).map((item) => (
          <article key={item.id}>
            <DishImage item={item} photo={photos[item.id]} />
            <div className="min-w-0">
              <h3 className="display text-2xl">{item.name}</h3>
              <p className="mt-2 text-sm">{item.line}</p>
              <div className="my-3 flex flex-wrap items-center gap-3">
                <strong className="text-xl">₹{item.price}</strong>
                <AddButton item={item} />
              </div>
              <ShareDish item={item} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
