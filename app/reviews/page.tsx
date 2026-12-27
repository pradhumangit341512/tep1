import Image from "next/image";
import Link from "next/link";
import { FriedEgg, Spark } from "@/components/Egg";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata(
  "/reviews",
  "Google Reviews in Jagatpura, Jaipur",
  "Read what customers say about The Egg Press in Jagatpura, Jaipur. See the latest reviews on Google or share your own experience at our food cart.",
);

// Manually checked against the public Google listing. Refresh the date,
// rating and count together. Preserve the reviewers' original wording.
const snapshot = {
  date: "2026-12-27",
  label: "27 Dec 2026",
  rating: "5.0",
  count: 64,
};
const reviews = [
  {
    author: "Aryan Chourasia",
    text: "The taste was really good and even the service was excellent… its a plus from my side",
    stars: 5,
  },
  {
    author: "dixit sharma",
    text: "Pls must try Egg ghotala and egg roll",
    stars: 5,
  },
  { author: "Vatsal Chopra", text: "Crzy crzy maja agya", stars: 5 },
];

function Stars({ value }: { value: number }) {
  return (
    <span
      role="img"
      aria-label={value + " out of 5 stars"}
      className="inline-flex gap-1"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[1em]"
          fill={i < value ? "var(--color-yolk)" : "none"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        >
          <path d="m12 2 3.05 6.34 6.95.96-5.06 4.88 1.24 6.92L12 17.8l-6.18 3.3 1.24-6.92L2 9.3l6.95-.96Z" />
        </svg>
      ))}
    </span>
  );
}

export default function ReviewsPage() {
  return (
    <>
      <section className="overflow-hidden border-b-2 bg-yolk">
        <div className="wrap grid items-center gap-9 py-8 md:gap-12 md:grid-cols-[1.25fr_1fr] md:py-20">
          <div>
            <p className="kicker">The Egg Press · {site.area}</p>
            <h1 className="display my-3 md:my-5 text-[clamp(3.7rem,8.3vw,7.5rem)]">
              Google
              <br />
              reviews<span className="text-chilli">.</span>
            </h1>
            <p className="max-w-md md:text-lg font-medium">
              What did you order? Tell us what you loved and what we could do
              better.
            </p>
            <div className="mt-5 md:mt-7 flex flex-wrap gap-3">
              <a
                href={site.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action"
              >
                Write a review ↗
              </a>
              <a
                href={site.readReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action secondary"
              >
                Read all on Google ↗
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-[94%] max-w-[370px] rotate-2 rounded-3xl border-[3px] bg-shell px-4 py-4 md:px-5 md:py-7 text-center shadow-[8px_8px_0_black]">
            <FriedEgg
              size={83}
              className="absolute -right-4 -top-6 size-16 -rotate-12 md:size-[83px]"
            />
            <Spark size={36} className="absolute -left-8 top-8" />
            <p className="kicker">Google rating</p>
            <div className="display my-1 text-6xl md:my-2 md:text-8xl">
              {snapshot.rating}
            </div>
            <div className="text-xl md:text-3xl">
              <Stars value={Number(snapshot.rating)} />
            </div>
            <p className="mt-2 font-bold">{snapshot.count} Google reviews</p>
            <p className="mt-1 text-sm">
              As of <time dateTime={snapshot.date}>{snapshot.label}</time>
            </p>
            <div className="mt-3 flex items-center justify-center gap-3 border-t-2 border-dashed pt-2 md:mt-5 md:pt-4 text-left">
              <Image
                src="/google-review-qr.png"
                alt="QR code to write a Google review for The Egg Press"
                width={116}
                height={116}
                unoptimized
                className="w-[116px] shrink-0 -rotate-2"
              />
              <div>
                <p className="display text-xl md:text-2xl">
                  Scan to
                  <br />
                  review us
                </p>
                <a
                  href="/review-card.pdf"
                  download
                  className="mt-2 inline-block text-sm font-bold underline underline-offset-4"
                >
                  Print QR card ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap py-14 md:py-20">
        <p className="kicker text-chilli">Selected Google reviews</p>
        <h2 className="display mt-3 text-4xl md:text-6xl">
          From our customers
        </h2>
        <ul className="my-8 grid gap-5 md:grid-cols-3">
          {reviews.map(({ author, text, stars }) => (
            <li
              key={author}
              className="flex flex-col rounded-3xl border-2 bg-shell p-6 shadow-[4px_4px_0_black]"
            >
              <div className="flex items-center justify-between text-xl">
                <Stars value={stars} />
                <span
                  aria-hidden="true"
                  className="display h-10 text-6xl text-chilli"
                >
                  “
                </span>
              </div>
              <blockquote className="my-5 flex-1 text-xl font-semibold leading-relaxed">
                {text}
              </blockquote>
              <p className="flex items-center gap-3 border-t border-ink/20 pt-4 font-bold">
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full border-2 bg-yolk text-sm uppercase"
                >
                  {author
                    .split(" ")
                    .map((word) => word[0])
                    .join("")}
                </span>
                {author}
              </p>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <a
            href={site.readReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline underline-offset-4"
          >
            See the latest reviews on Google ↗
          </a>
          <Link href="/menu" className="action">
            Explore the menu →
          </Link>
        </div>
      </section>
    </>
  );
}
