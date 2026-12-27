import { newDishes } from "@/lib/menu";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-yolk">
      <div className="wrap hero">
        <div>
          <a
            href={site.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="kicker inline-flex items-center gap-2 hover:underline"
          >
            <svg
              width="19"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden
            >
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {site.area}
          </a>
          <h1>
            Eggs with
            <br />
            <span>
              attitude.
              <svg viewBox="0 0 460 28" aria-hidden>
                <path
                  fill="currentColor"
                  d="M1 25Q145-8 435 5Q481 12 437 15Q240 9 12 28Z"
                />
              </svg>
            </span>
          </h1>
          <p className="max-w-[28rem] font-semibold">
            Visit The Egg Press opposite AU Bank in Jagatpura, Jaipur. Try our
            omelettes, egg rolls, bhurji and pure veg dishes.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="action" href="/menu">
              Explore menu <span aria-hidden>↗</span>
            </Link>
            <a
              href={newDishes.length ? "#fresh" : "#favourites"}
              className="action secondary"
            >
              {newDishes.length ? "New dishes" : "Bestsellers"}{" "}
              <span aria-hidden>↓</span>
            </a>
          </div>
        </div>
        <Image
          unoptimized
          priority
          src="/sunny.svg"
          width="620"
          height="550"
          alt="A smiling fried egg chef in red sneakers carrying a spatula"
        />
      </div>
    </section>
  );
}
