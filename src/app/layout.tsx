import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aurora Dental Studio | Premium Dental Care in Boston",
  description: "Experience advanced, personalized dental care at Aurora Dental Studio in Boston. Explore cosmetic dentistry, smile makeovers, dental implants, orthodontics, and preventative care in a luxury, comfortable environment.",
  keywords: [
    "luxury dental clinic boston",
    "premium dentist boston",
    "cosmetic dentistry boston",
    "dental implants boston",
    "orthodontics boston",
    "smile makeover boston",
    "advanced dental technology",
    "Aurora Dental Studio"
  ],
  authors: [{ name: "Aurora Dental Studio" }],
  openGraph: {
    title: "Aurora Dental Studio | Premium Dental Care in Boston",
    description: "Experience advanced, personalized dental care at Aurora Dental Studio. Explore cosmetic dentistry, implants, orthodontics, and preventative care in a luxury, comfortable environment.",
    url: "https://auroradentalboston.com",
    siteName: "Aurora Dental Studio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        {/* LocalBusiness Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              "name": "Aurora Dental Studio",
              "image": "https://auroradentalboston.com/images/hero_consultation.jpg",
              "@id": "https://auroradentalboston.com/#dentist",
              "url": "https://auroradentalboston.com",
              "telephone": "+16175550189",
              "priceRange": "$$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "45 Newbury Street",
                "addressLocality": "Boston",
                "addressRegion": "MA",
                "postalCode": "02116",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 42.3514,
                "longitude": -71.0772
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday"
                  ],
                  "opens": "09:00",
                  "closes": "18:00"
                }
              ],
              "sameAs": [
                "https://www.facebook.com/auroradentalboston",
                "https://www.instagram.com/auroradentalboston"
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-brand-ivory text-brand-primary">
        {children}
      </body>
    </html>
  );
}
