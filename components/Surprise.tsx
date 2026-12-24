"use client";
import { useRef, useState } from "react";
import type { MenuItem } from "@/lib/menu";
import type { Photo } from "@/lib/photos";
import { DishImage } from "./DishImage";
import { AddButton } from "./AddButton";
import { ShareDish } from "./ShareDish";

export function Surprise({
  items,
  photos,
}: {
  items: MenuItem[];
  photos: Record<string, Photo>;
}) {
  const panel = useRef<HTMLDialogElement>(null);
  const [pick, setPick] = useState<MenuItem>();
  function choose() {
    const pool = items.filter((i) => i.id !== pick?.id);
    setPick(pool[Math.floor(Math.random() * pool.length)] ?? items[0]);
    if (!panel.current?.open) panel.current?.showModal();
  }
  if (items.length < 2) return null;
  return (
    <>
      <button className="lucky" onClick={choose}>
        ✳ Surprise me
      </button>
      <dialog
        className="surprise"
        ref={panel}
        aria-label="Your surprise dish"
        onClick={(e) => {
          if (e.target === panel.current) panel.current.close();
        }}
      >
        <div className="p-6">
          <button
            className="absolute right-3 top-3 size-9 rounded-full border-2 text-xl"
            aria-label="Close suggestion"
            onClick={() => panel.current?.close()}
          >
            ×
          </button>
          <p className="kicker mt-1">Your lucky pick</p>
          {pick && (
            <>
              <div aria-live="polite">
                <div key={pick.id} className="reveal-dish">
                  <DishImage item={pick} photo={photos[pick.id]} />
                  <span aria-hidden="true" />
                  <span aria-hidden="true" />
                </div>
                <h3 className="display text-3xl">{pick.name}</h3>
                <strong className="my-3 block text-xl">₹{pick.price}</strong>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  className="rounded-full border-2 px-4 py-2 font-bold"
                  onClick={choose}
                >
                  Pick again
                </button>
                <AddButton item={pick} />
              </div>
              <div className="mt-4">
                <ShareDish key={pick.id} item={pick} />
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
