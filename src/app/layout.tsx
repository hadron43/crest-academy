import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { site, faqs, branches } from "@/lib/site";
import "./globals.css";

const heading = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const title = "Crest Academy Munirka & Vasant Kunj | Physics, Chemistry, Maths & Biology Coaching, Class 9–12, JEE & NEET";
const description =
  "Rated 5.0★ by 259 students on Google. Crest Academy, with branches in Munirka and Vasant Kunj, New Delhi, offers Physics, Chemistry, Maths & Biology coaching for Class 9–12, CBSE boards, JEE and NEET, with Physics taught by an IIT Delhi alumnus. Book a free demo class on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "physics coaching Munirka",
    "chemistry coaching Munirka",
    "NEET coaching Munirka",
    "physics coaching Vasant Kunj",
    "NEET JEE coaching Vasant Kunj",
    "JEE coaching South Delhi",
    "class 11 12 physics tuition Delhi",
    "Crest Academy",
    "coaching near Munirka metro",
    "RK Puram coaching",
    "Vasant Vihar tuition",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2f1868",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      name: site.name,
      url: site.url,
      telephone: site.phones[0],
      email: site.email,
      image: `${site.url}/og.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${site.address.line1}, ${site.address.line2}`,
        addressLocality: site.address.city,
        postalCode: site.address.pin,
        addressRegion: "Delhi",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      openingHours: "Mo-Su 10:00-21:00",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: site.rating.value,
        reviewCount: site.rating.count,
      },
      hasMap: site.mapsLink,
      department: branches
        .filter((b) => b.id !== "munirka" && b.address)
        .map((b) => ({
          "@type": ["EducationalOrganization", "LocalBusiness"],
          name: `${site.name}, ${b.name}`,
          url: site.url,
          telephone: site.phones[0],
          address: {
            "@type": "PostalAddress",
            streetAddress: b.address,
            addressLocality: site.address.city,
            addressRegion: "Delhi",
            addressCountry: "IN",
          },
          ...(b.geo && { geo: { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng } }),
          ...(b.mapsLink && { hasMap: b.mapsLink }),
        })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable} antialiased`}>
      <body className="min-h-dvh font-sans">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
