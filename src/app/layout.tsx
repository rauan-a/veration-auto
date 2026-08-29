import type { Metadata } from "next";
import { Oswald, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { company } from "@/data/company";

const display = Oswald({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://veraton-auto.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: company.seo.title,
  description: company.seo.description,
  alternates: {
    canonical: "/",
  },
  // TODO: add Google Search Console verification
  // verification: { google: "" },
  openGraph: {
    title: company.seo.title,
    description: company.seo.description,
    url: siteUrl,
    siteName: company.name,
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/images/hero/og-cover.svg",
        width: 1200,
        height: 630,
        alt: `${company.name} — автосервис в ${company.city}`,
      },
    ],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: company.name,
    image: `${siteUrl}/images/hero/og-cover.svg`,
    telephone: company.phones.mainTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.addressShort,
      addressLocality: company.city,
      addressCountry: "KZ",
    },
    foundingDate: String(company.foundedYear),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: company.rating.value,
      reviewCount: company.rating.count,
    },
    url: siteUrl,
    sameAs: [company.instagram.link, company.rating.link2gis],
  };

  return (
    <html lang="ru" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body antialiased bg-graphite-950 text-steel-200">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
