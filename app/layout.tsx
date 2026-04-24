import type { Metadata } from "next";
import { Anton, Chivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
});

const sans = Chivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Birkenfeld HVAC Bakersfield — 24-Hour AC & Heat.",
  description:
    "Bakersfield HVAC contractor. AC installation, repair, and energy-efficient calibration. Open 24 hours. (661) 278-0925.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: "Birkenfeld HVAC Bakersfield",
    description:
      "HVAC contractor in Bakersfield, CA. AC installation, repair, energy-efficient calibration. Open 24 hours.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "13117 Birkenfeld Ave",
      addressLocality: "Bakersfield",
      addressRegion: "CA",
      postalCode: "93314",
      addressCountry: "US",
    },
    telephone: "+1-661-278-0925",
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "1",
    },
    areaServed: "Bakersfield, CA",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
