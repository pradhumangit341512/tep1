import { pageMetadata } from "@/lib/seo";
import { NewDishes } from "@/components/NewDishes";
import { CateringTeaser } from "@/components/CateringTeaser";
import { CategoryTiles } from "@/components/CategoryTiles";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Order } from "@/components/Order";
import { PhotoStrip } from "@/components/PhotoStrip";

import { Signature } from "@/components/Signature";
import { Steps } from "@/components/Steps";

export const metadata = pageMetadata(
  "/",
  "Egg Restaurant in Jagatpura, Jaipur",
  "Explore 70+ egg dishes at The Egg Press, Jagatpura. See prices for omelettes, egg rolls, bhurji and vegetarian dishes. Order for pickup or delivery on WhatsApp.",
);

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <NewDishes />
      <Signature />
      <PhotoStrip />
      <CategoryTiles />
      <Steps />

      <CateringTeaser />
      <Order />
    </>
  );
}
