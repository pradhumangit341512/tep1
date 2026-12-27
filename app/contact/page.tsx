import { pageMetadata } from "@/lib/seo";

import { Faq, type FaqItem } from "@/components/Faq";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Contact & Directions in Jagatpura, Jaipur",
  "Call The Egg Press on +91 91163 46573, message us on WhatsApp or get directions to our Jagatpura location in Jaipur.",
);

const faqs: FaqItem[] = [
  {
    q: "Do you have vegetarian food?",
    a: "Yes. We have a complete pure-veg menu: rolls, burgers, rice and noodles, and Maggi. Use the “Pure veg only” switch on the menu page.",
  },
  {
    q: "How do I order?",
    a: `Add dishes on the menu page and send the order to us on WhatsApp, choosing pickup or home delivery.${site.swiggyUrl ? " You can also order on Swiggy." : ""}`,
  },
  {
    q: "Can I add an extra egg or butter?",
    a: "Yes. Extra Egg is ₹30, Extra Butter is ₹20, Kulcha (1 pc.) is ₹15 and Bread (2 pcs.) is ₹10.",
  },
  {
    q: "Do you cater for events?",
    a: "We do. Use the Catering page or call us and tell us the date and number of guests.",
  },
];

const cards = [
  { label: "Call us", value: site.phone, href: site.phoneHref },
  {
    label: "WhatsApp",
    value: "Chat and order",
    href: `https://wa.me/${site.whatsapp}`,
  },
  ...(site.swiggyUrl
    ? [{ label: "Swiggy", value: "Order for delivery", href: site.swiggyUrl }]
    : []),
  {
    label: "Directions",
    value: "Open in Google Maps",
    href: site.directionsUrl,
  },
  { label: "Google", value: "Leave a review", href: site.reviewUrl },
];

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Say hello. Or order.">
        <a
          className="underline underline-offset-4"
          href={site.directionsUrl}
          rel="noreferrer"
          target="_blank"
        >
          {site.fullAddress} ↗
        </a>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <ul
          className={`grid gap-4 sm:grid-cols-2 ${cards.length > 4 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}
        >
          {cards.map((c, i) => (
            <li key={c.label}>
              <Reveal delay={i * 0.07} y={18}>
                <a
                  href={c.href}
                  target={c.href.startsWith("tel:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="block h-full rounded-3xl border-4 border-ink bg-yolk p-6 transition hover:-translate-y-1.5 hover:shadow-[8px_8px_0_0_var(--color-ink)]"
                >
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em]">
                    {c.label}
                  </p>
                  <p className="mt-2 break-words font-display text-xl font-black leading-tight">
                    {c.value}
                  </p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
        {(site.address || site.hours) && (
          <div className="mt-8 grid gap-4 rounded-3xl border-4 border-ink bg-shell p-6 sm:grid-cols-2">
            {site.address && (
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-chilli">
                  Address
                </p>
                <p className="mt-1 text-lg font-semibold">{site.fullAddress}</p>
              </div>
            )}
            {site.hours && (
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-chilli">
                  Opening hours
                </p>
                <p className="mt-1 text-lg font-semibold">{site.hours}</p>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-24 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border-4 border-ink bg-shell shadow-[8px_8px_0_0_var(--color-ink)]">
            <iframe
              title="Map showing The Egg Press in Jagatpura, Jaipur"
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-96 w-full border-0"
            />
          </div>
          <a
            href={site.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-bold underline underline-offset-4"
          >
            Open in Google Maps →
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-5 font-display text-4xl font-black">
            Good to know
          </h2>
          <Faq items={faqs} />
        </Reveal>
      </section>
    </>
  );
}
