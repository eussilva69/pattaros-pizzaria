import type { Metadata, Viewport } from "next";
import { Kanit } from "next/font/google";

import { site } from "@/content/site";
import { SCHEDULE } from "@/lib/hours";
import { BODY_SCRIPT, HEAD_SCRIPT } from "@/lib/motion-script";
import "./globals.css";

const kanit = Kanit({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-kanit",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "Pattaro's | Pizza & slice em Arujá",
  description: site.description,
  openGraph: {
    title: "Pattaro's | Pizza & slice em Arujá",
    description: site.description,
    locale: "pt_BR",
    type: "website",
    siteName: "Pattaro's",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#cb2d14",
};

const DAY_SCHEMA = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hhmm = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Pattaro's",
  alternateName: "Pattaro's pizza & slice",
  description: site.description,
  servesCuisine: "Pizza",
  telephone: site.phoneE164,
  ...(siteUrl ? { url: siteUrl, hasMenu: new URL("/#cardapio", siteUrl).href } : {}),
  sameAs: [site.instagram.url],
  hasMap: site.maps.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Arujá",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.maps.lat, longitude: site.maps.lng },
  openingHoursSpecification: SCHEDULE.flatMap((shift, day) =>
    shift
      ? [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: DAY_SCHEMA[day],
            opens: hhmm(shift.open),
            closes: hhmm(shift.close),
          },
        ]
      : [],
  ),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: o script do <head> põe a classe "js" e o do
    // <body> marca data-scrolled aqui, antes de o React hidratar.
    <html lang="pt-BR" className={`${kanit.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <script dangerouslySetInnerHTML={{ __html: BODY_SCRIPT }} />
      </body>
    </html>
  );
}
