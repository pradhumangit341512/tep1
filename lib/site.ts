// ─────────────────────────────────────────────────────────────────────────
// SETTINGS YOU SHOULD FILL IN (each can also be set as an environment
// variable in Vercel → Project → Settings → Environment Variables)
// ─────────────────────────────────────────────────────────────────────────
// 1. Your restaurant's own Swiggy page, e.g.
//    https://www.swiggy.com/city/jaipur/the-egg-press-jagatpura-rest123456
//    While this is empty, every "Order on Swiggy" button is hidden, so
//    customers are never sent to the wrong place.
const SWIGGY_URL = "";
// 2. Full street address, shown on Contact and in Google's structured data.
const ADDRESS = "Capital High Street Food Cart, opposite AU Bank, Jagatpura";
// 3. Opening hours, e.g. "Mon–Sun, 5:00 PM – 12:00 AM".
const HOURS = "Daily, 5:30 PM – 11:30 PM";
// 4. Instagram page URL (optional).
const INSTAGRAM = "";
// ─────────────────────────────────────────────────────────────────────────

const env = (v: string | undefined, fallback: string) =>
  v && v.trim() !== "" ? v.trim() : fallback;

const placeId = "ChIJ9UyM0o3JbTkRO_QD1T8BOXE";
const address = env(process.env.NEXT_PUBLIC_ADDRESS, ADDRESS);
const pin = env(process.env.NEXT_PUBLIC_PIN_CODE, "302017");
const fullAddress = address + ", Jaipur, Rajasthan " + pin;
const mapsQuery = encodeURIComponent("The Egg Press, " + fullAddress);
export const site = {
  name: "The Egg Press",
  tagline: "Fresh. Fast. Egg-cellent.",
  area: "Jagatpura, Jaipur",
  city: "Jaipur",
  region: "Rajasthan",
  phone: "+91 91163 46573",
  phoneHref: "tel:+919116346573",
  // WhatsApp number: international format, digits only.
  whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP, "919116346573"),
  // Google review link built from the Place ID printed in your QR code.
  readReviewsUrl: "https://search.google.com/local/reviews?placeid=" + placeId,
  reviewUrl: "https://search.google.com/local/writereview?placeid=" + placeId,
  profileUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    mapsQuery +
    "&query_place_id=" +
    placeId,
  mapEmbed: "https://www.google.com/maps?q=" + mapsQuery + "&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    mapsQuery +
    "&destination_place_id=" +
    placeId,
  swiggyUrl: env(process.env.NEXT_PUBLIC_SWIGGY_URL, SWIGGY_URL),
  address,
  fullAddress,
  hours: env(process.env.NEXT_PUBLIC_HOURS, HOURS),
  // Only publish machine-readable hours while the verified schedule applies.
  openingHours: process.env.NEXT_PUBLIC_HOURS?.trim() ? undefined : "Mo-Su 17:30-23:30",
  instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM, INSTAGRAM),
  // Production address of the site. Change it when you connect a custom domain.
  url: new URL(
    env(process.env.NEXT_PUBLIC_SITE_URL, "https://www.theeggpress.in"),
  ).origin,
  pin,
  // Optional analytics / Search Console (leave empty to disable)
  gaId: env(process.env.NEXT_PUBLIC_GA_ID, ""), // e.g. G-XXXXXXXXXX
  gscToken: env(process.env.NEXT_PUBLIC_GSC_VERIFICATION, ""),
  menuPdf: "/menu/the-egg-press-menu.pdf",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our story" },
  { href: "/catering", label: "Catering" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
