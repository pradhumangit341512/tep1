import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CartProvider } from "@/lib/cart";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Egg Press | Best Egg Dishes & Omelettes in Jagatpura, Jaipur",
    template: "%s | The Egg Press",
  },
  description: `Best omelettes, tandoori egg dishes, egg rolls, bhurji, pizzas and burgers in Jagatpura, Jaipur. 70+ egg dishes plus a pure-veg menu. Order on WhatsApp${site.swiggyUrl ? " or Swiggy" : ""}.`,
  keywords: [
    "egg restaurant in Jagatpura",
    "best omelette in Jaipur",
    "tandoori omelette Jaipur",
    "egg rolls in Jagatpura",
    "egg catering in Jaipur",
    "egg street food Jaipur",
  ],
  alternates: { canonical: "./" },
  verification: site.gscToken ? { google: site.gscToken } : undefined,
  openGraph: {
    title: "The Egg Press",
    description: "Fresh. Fast. Egg-cellent.",
    images: ["/logo.png"],
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_IN",
  },
  icons: { icon: "/logo.png" },
};

export const viewport: Viewport = { themeColor: "#fcd02c" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  description: "Egg street food and a pure-veg menu in Jagatpura, Jaipur.",
  telephone: site.phone,
  servesCuisine: ["Egg dishes", "Indian street food"],
  image: `${site.url}/logo.png`,
  url: site.url,
  hasMenu: `${site.url}/menu`,
  address: {
    "@type": "PostalAddress",
    ...(site.address ? { streetAddress: site.address } : {}),
    addressLocality: "Jagatpura, Jaipur",
    addressRegion: site.region,
    addressCountry: "IN",
  },
  ...(site.instagram ? { sameAs: [site.instagram] } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#content"
          className="sr-only z-[100] rounded-full bg-ink px-4 py-2 font-bold text-yolk focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <CartProvider>
          <Navbar />
          <main id="content">{children}</main>
          <Footer />
          <MobileBar />
          <WhatsAppFab />
          <CartDrawer />
        </CartProvider>
        {/^G-[A-Z0-9]+$/.test(site.gaId) && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.gaId}');`}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
