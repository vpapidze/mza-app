import { headers } from "next/headers";
import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Noto_Sans_Georgian,
  Noto_Serif_Georgian,
} from "next/font/google";
import { RestaurantJsonLd } from "@/components/RestaurantJsonLd";
import { defaultLocale, isLocale, localeHtmlLang } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
});

const notoSansGeorgian = Noto_Sans_Georgian({
  variable: "--font-noto-sans-georgian",
  subsets: ["georgian", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const notoSerifGeorgian = Noto_Serif_Georgian({
  variable: "--font-noto-serif-georgian",
  subsets: ["georgian", "latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: "MZA", url: siteConfig.url }],
  creator: "MZA",
  publisher: "MZA",
  category: "food",
  applicationName: "მზა · MZA",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: `/${defaultLocale}`,
    languages: {
      ka: "/ka",
      en: "/en",
      ru: "/ru",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: `/${defaultLocale}`,
    siteName: `${siteConfig.name} · ${siteConfig.nameEn}`,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1600,
        height: 1200,
        alt: "მზა · MZA — ქართული კაფე და რესტორანი",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/twitter-image.jpg"],
  },
  other: {
    "geo.region": "GE-TB",
    "geo.placename": "Tbilisi",
    "og:email": siteConfig.email,
    "og:phone_number": siteConfig.phoneDisplay,
    "og:street-address": siteConfig.address.street,
    "og:locality": siteConfig.address.city,
    "og:country-name": siteConfig.address.country,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerLocale = (await headers()).get("x-locale") ?? defaultLocale;
  const lang = isLocale(headerLocale)
    ? localeHtmlLang[headerLocale]
    : localeHtmlLang[defaultLocale];

  return (
    <html
      lang={lang}
      className={`${cormorant.variable} ${notoSansGeorgian.variable} ${notoSerifGeorgian.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <RestaurantJsonLd />
        {children}
      </body>
    </html>
  );
}
