import { dishById } from "./dishes";
import type { Metadata } from "next";
import { site } from "./site";
import { addOns, categories, type Category } from "./menu";

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = site.url + path;
  const headline = title + " | " + site.name;
  return {
    title: { absolute: headline },
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: headline,
      description,
      siteName: site.name,
      type: "website",
      locale: "en_IN",
      images: [site.url + "/logo.png"],
    },
    twitter: {
      card: "summary",
      title: headline,
      description,
      images: [site.url + "/logo.png"],
    },
  };
}

const names: Record<string, string> = {
  tandoori: "Tandoori Egg Specials",
  main: "Egg Curry, Biryani & Main Courses",
  "half-fry": "Half Fry Eggs",
  chinese: "Egg Noodles & Fried Rice",
  thali: "Egg Thali Combos",
  "veg-rice": "Veg Rice & Noodles",
};
export function sectionName(section: Category) {
  return names[section.id] || section.title;
}

export const restaurant = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": site.url + "/#restaurant",
  name: site.name,
  url: site.url,
  logo: site.url + "/logo.png",
  image: site.url + "/logo.png",
  description: "Egg street food and a pure-veg menu in " + site.area + ".",
  telephone: site.phoneHref.slice(4),
  openingHours: site.openingHours,
  servesCuisine: ["Indian street food", "Egg dishes"],
  menu: site.url + "/menu",
  hasMenu: {
    "@id": site.url + "/menu#menu",
    "@type": "Menu",
    url: site.url + "/menu",
  },
  hasMap: site.profileUrl,
  address: {
    "@type": "PostalAddress",
    ...(site.address ? { streetAddress: site.address } : {}),
    ...(site.pin ? { postalCode: site.pin } : {}),
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "IN",
  },
  ...(site.instagram ? { sameAs: [site.instagram] } : {}),
};

export const menuSchema = {
  "@context": "https://schema.org",
  "@type": "Menu",
  "@id": site.url + "/menu#menu",
  name: site.name + " menu",
  url: site.url + "/menu",
  inLanguage: "en-IN",
  hasMenuSection: [
    ...categories,
    { title: "Add-ons", id: "extras", items: addOns },
  ].map((c) => ({
    "@type": "MenuSection",
    name: c.title,
    ...(c.id !== "extras" ? { url: site.url + "/menu/" + c.id } : {}),
    hasMenuItem: c.items.map((i) => ({
      "@type": "MenuItem",
      name: i.name,
      ...(dishById.has(i.id)
        ? {
            url: site.url + dishById.get(i.id)!.path,
            description: dishById.get(i.id)!.description,
          }
        : {}),
      offers: { "@type": "Offer", price: i.price, priceCurrency: "INR" },
    })),
  })),
};
