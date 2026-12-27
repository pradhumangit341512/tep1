import Image from "next/image";
import type { MenuItem } from "@/lib/menu";
import type { Photo } from "@/lib/photos";

export function DishImage({
  item,
  photo,
  className,
}: {
  item: MenuItem;
  photo?: Photo;
  className?: string;
}) {
  return (
    <Image
      src={photo?.src ?? "/illustrations/" + item.id + ".svg"}
      alt={photo?.alt ?? item.name + " illustration"}
      width={480}
      height={photo ? 480 : 416}
      sizes="(max-width:640px) 45vw, 300px"
      unoptimized={!photo}
      className={className}
    />
  );
}
