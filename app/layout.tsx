import type { Metadata, Viewport } from "next";
import { Fraunces, Rubik } from "next/font/google";

import { CartProvider } from "@/components/cart/cart-provider";
import { CartSheet } from "@/components/cart/cart-sheet";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { TopBanner } from "@/components/site/top-banner";
import { Toaster } from "@/components/ui/sonner";
import { SITE } from "@/lib/site";

import "./globals.css";

const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

const title = `${SITE.fullName} · ${SITE.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: {
    default: title,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title,
    description: SITE.description,
    siteName: SITE.fullName,
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#fcd4b8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${rubik.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <CartProvider>
          <TopBanner />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartSheet />
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
