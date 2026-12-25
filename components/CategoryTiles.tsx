import Link from "next/link";
import { tabs } from "@/lib/menu";

export function CategoryTiles() {
  return (
    <section className="border-y-2 bg-yolk">
      <div className="wrap py-16">
        <p className="kicker">Explore the menu</p>
        <h2 className="display mt-3 text-5xl sm:text-6xl">What’s cooking?</h2>
        <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {tabs.map((c) => (
            <li key={c.id}>
              <Link
                className="group flex items-center gap-2 border-t border-ink/40 py-4 font-bold hover:underline"
                prefetch={false}
                href={"/menu/" + c.id}
              >
                {c.title}
                <span className="ml-auto text-xs">
                  from ₹{Math.min(...c.items.map((i) => i.price))}
                </span>
                <span className="text-xl transition group-hover:-translate-y-1">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
