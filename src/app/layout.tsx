import type { Metadata } from "next";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import { GsapProvider } from "@/components/animations/GsapProvider";
import { PreloaderCurtain } from "@/components/animations/PreloaderCurtain";
import { RouteTransition } from "@/components/animations/RouteTransition";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/navigation/Header";
import { siteConfig } from "@/config/site";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-wordmark",
  display: "swap",
});

const zalandoSansExpanded = localFont({
  src: [
    {
      path: "./fonts/zalando-sans-expanded-latin.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "./fonts/zalando-sans-expanded-latin-ext.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-zalando-expanded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || siteConfig.seo.siteUrl),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.description,
    url: "/",
    siteName: siteConfig.brandName,
    locale: siteConfig.seo.locale,
    type: "website",
    images: [
      {
        url: "/images/hero/hero-portrait.jpg",
        width: 1024,
        height: 1024,
        alt: `${siteConfig.brandName} — ${siteConfig.locationLabel}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.description,
    images: ["/images/hero/hero-portrait.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${zalandoSansExpanded.variable} ${cormorantGaramond.variable}`}
    >
      <body>
        <GsapProvider>
          <PreloaderCurtain />
          <Header />
          <RouteTransition>{children}</RouteTransition>
          <Footer />
        </GsapProvider>
      </body>
    </html>
  );
}
