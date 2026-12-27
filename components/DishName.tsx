import Link from "next/link";
import { dishById } from "@/lib/dishes";
import type { MenuItem } from "@/lib/menu";

export function DishName({ item }: { item: MenuItem }) {
  const dish = dishById.get(item.id);
  return (
    <h3 className="font-extrabold">
      {dish ? (
        <Link
          href={dish.path}
          prefetch={false}
          className="underline decoration-yolk decoration-2 underline-offset-4 hover:decoration-ink"
        >
          {item.name}
        </Link>
      ) : (
        item.name
      )}
    </h3>
  );
}
