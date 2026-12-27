"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  addOns,
  tabs,
  signatures,
  byId,
  newDishes,
  launchIds,
  type Category,
} from "@/lib/menu";
import { categoryPhotos, type Photo } from "@/lib/photos";
import { AddButton } from "./AddButton";

import { DishName } from "@/components/DishName";
import { DishImage } from "./DishImage";
import { Surprise } from "./Surprise";
import { ShareDish } from "./ShareDish";

const best = new Set(signatures.map((s) => s.id));
const extras: Category = {
  id: "extras",
  title: "Add-ons",
  items: addOns,
  blurb: "",
};
const launches: Category = {
  id: "new",
  title: "New dishes",
  items: newDishes,
  blurb: "",
  virtual: true,
};
const sections = [...(newDishes.length ? [launches] : []), ...tabs, extras];

export function MenuExplorer({ photos }: { photos: Record<string, Photo> }) {
  const [active, select] = useState("all");
  const [veg, setVeg] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [query, search] = useState("");
  const [sort, order] = useState("default");
  const menu = useRef<HTMLElement>(null);

  function reset(id = "all") {
    select(id);
    setVeg(false);
    setFeatured(false);
    search("");
    order("default");
  }
  useEffect(() => {
    const read = () => {
      const id = window.location.hash.slice(1);
      const validDish = id.startsWith("dish-") && byId.has(id.slice(5));
      reset(validDish || sections.some((s) => s.id === id) ? id : "all");
      if (id)
        requestAnimationFrame(() =>
          menu.current?.scrollIntoView({ behavior: "instant" }),
        );
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  useEffect(() => {
    const current = menu.current?.querySelector<HTMLElement>(
      ".categories [aria-pressed=true]",
    );
    if (current?.parentElement)
      current.parentElement.scrollLeft = current.offsetLeft - 12;
  }, [active, veg, featured]);

  function change(id: string) {
    select(id);
    const hash = id === "all" ? "" : "#" + id;
    if (location.hash !== hash)
      window.history.replaceState(
        null,
        "",
        location.pathname + location.search + hash,
      );
    if (menu.current && menu.current.getBoundingClientRect().top < 68)
      menu.current.scrollIntoView({ behavior: "instant" });
  }
  const normalize = (value: string) =>
    value
      .toLowerCase()
      .replace(/omelet(te)?s?/g, "omelette")
      .replace(/anday|anda|eggs?/g, "egg")
      .replace(/bhurji|burji|bhurjee/g, "bhurji")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const terms = normalize(query).split(" ");
  const options = sections.filter(
    (c) =>
      (!veg || c.veg || c === extras) &&
      (!featured || c.items.some((i) => best.has(i.id))),
  );
  const single = active.startsWith("dish-") ? active.slice(5) : null;
  const groups = options
    .filter((c) => (active === "all" || single ? !c.virtual : c.id === active))

    .map((c) => {
      const items = c.items.filter(
        (i) =>
          (!single || i.id === single) &&
          (!veg || !i.egg) &&
          (!featured || best.has(i.id)) &&
          terms.every((term) =>
            normalize(
              [
                i.name,
                c.title,
                i.tag,
                c.veg ? "veg" : c.id === "extras" ? "" : "egg",
              ].join(" "),
            ).includes(term),
          ),
      );
      if (sort !== "default")
        items.sort((a, b) =>
          sort === "low" ? a.price - b.price : b.price - a.price,
        );
      return { ...c, items };
    })
    .filter((c) => c.items.length);
  const count = groups.reduce((sum, c) => sum + c.items.length, 0);
  return (
    <section ref={menu} className="menu-section pb-20">
      <div className="filters">
        <div className="wrap">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="search"
              aria-label="Search the menu"
              placeholder="Search dishes, categories or add-ons…"
              value={query}
              onChange={(e) => {
                search(e.target.value);
                change("all");
              }}
            />
            <button
              aria-pressed={veg}
              onClick={() => {
                setVeg(!veg);
                setFeatured(false);
                search("");
                change("all");
              }}
            >
              Pure veg
            </button>
            <button
              aria-pressed={featured}
              onClick={() => {
                setFeatured(!featured);
                setVeg(false);
                search("");
                change("all");
              }}
            >
              Bestsellers
            </button>
            <select
              value={sort}
              onChange={(e) => order(e.target.value)}
              aria-label="Sort within each category"
            >
              <option value="default">Sort</option>
              <option value="low">Price ↑</option>
              <option value="high">Price ↓</option>
            </select>
          </div>
          <div className="categories" role="group" aria-label="Categories">
            {[{ id: "all", title: "All" }, ...options].map((c) => (
              <button
                key={c.id}
                aria-pressed={active === c.id}
                onClick={() => {
                  search("");
                  change(c.id);
                }}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="my-5 flex flex-wrap items-center gap-2 text-sm font-bold">
          <Surprise
            items={groups
              .filter((g) => g.id !== "extras")
              .flatMap((g) => g.items)}
            photos={photos}
          />
          <span role="status">
            {count} {count === 1 ? "item" : "items"}
          </span>
          <button
            className="ml-auto underline"
            onClick={() => {
              reset();
              change("all");
            }}
          >
            {single || active === "new" ? "Show full menu" : "Reset filters"}
          </button>
        </div>
        {!count && (
          <p className="py-16 text-center font-bold">
            No matches. Try another search or reset the filters.
          </p>
        )}
        {groups.map((c) => (
          <section key={c.id} className="mb-10">
            {categoryPhotos[c.id] && (
              <Image
                {...categoryPhotos[c.id]}
                alt={categoryPhotos[c.id].alt}
                width={1024}
                height={320}
                className="mb-5 h-52 w-full rounded-2xl object-cover"
              />
            )}
            <h2 className="display mb-5 text-3xl sm:text-4xl">
              {c.title}{" "}
              {c.veg && <span className="kicker text-leaf">Pure veg</span>}
            </h2>
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {c.items.map((item) => {
                const pic = photos[item.id];
                return (
                  <li className="menu-item" key={item.id}>
                    <DishImage
                      item={item}
                      photo={pic}
                      className="menu-picture"
                    />
                    <div className="min-w-0 flex-1">
                      {launchIds.has(item.id) && (
                        <span className="new-badge">New</span>
                      )}
                      <DishName item={item} />
                      {single && <ShareDish item={item} />}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-1">
                        <strong>₹{item.price}</strong>
                        {best.has(item.id) && (
                          <span className="text-xs font-bold text-chilli">
                            ★ Bestseller
                          </span>
                        )}
                        {!best.has(item.id) && item.tag && (
                          <span className="text-xs font-bold capitalize">
                            {item.tag}
                          </span>
                        )}
                        <AddButton item={item} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
