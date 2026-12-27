import { ContactEvents } from "@/components/ContactEvents";
import { JsonLd } from "@/components/JsonLd";
import { restaurant } from "@/lib/seo";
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
  verification: site.gscToken ? { google: site.gscToken } : undefined,
  icons: { icon: "/logo.png" },
};

export const viewport: Viewport = { themeColor: "#fccf2c" };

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
            <ContactEvents />
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.gaId}',{page_location:location.origin+location.pathname,allow_google_signals:false,allow_ad_personalization_signals:false});`}
            </Script>
          </>
        )}
        <JsonLd data={restaurant} />
      </body>
    </html>
  );
}
