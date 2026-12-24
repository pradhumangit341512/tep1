import { readdirSync } from "node:fs";
import { join } from "node:path";
import { catalogue } from "./menu";
import { itemPhotos, type Photo } from "./photos";

// Read at page generation so missing images never make network requests.
export function dishPhotos(): Record<string, Photo> {
  const files = new Map<string, string>();
  for (const file of readdirSync(join(process.cwd(), "public"), {
    recursive: true,
    encoding: "utf8",
  })) {
    const match = /^photos[/\\]([a-z0-9-]+)\.(webp|jpe?g|png|avif)$/i.exec(
      file,
    );
    if (match)
      files.set(match[1].toLowerCase(), "/" + file.replaceAll("\\", "/"));
  }
  const result: Record<string, Photo> = {};
  for (const { id, name } of catalogue) {
    const src = files.get(id);
    if (src) result[id] = { src, alt: name };
    else if (itemPhotos[name]) result[id] = itemPhotos[name];
  }
  return result;
}
