import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Master Construction | Home Remodeling Services in Southwest Louisiana",
  description: "Transform your home with professional remodeling services. Kitchen remodeling, bathroom renovations, room additions. Serving Southwest Louisiana. Free estimates!",
  keywords: "home remodeling, kitchen remodeling, bathroom renovation, room addition, Southwest Louisiana, Jeff Davis Parish, Acadia Parish, home renovation, contractor",
  openGraph: {
    title: "Master Construction | Home Remodeling Services",
    description: "Transform your home with professional remodeling services. Free estimates in Southwest Louisiana.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Master Construction",
              "description": "Professional home remodeling services for residential properties in Southwest Louisiana",
              "telephone": "(337) 570-1571",
              "email": "freshpaintprofessionals@gmail.com",
              "areaServed": [
                "Southwest Louisiana",
                "Jeff Davis Parish",
                "Acadia Parish"
              ],
              "serviceType": [
                "Kitchen Remodeling",
                "Bathroom Remodeling",
                "Room Additions",
                "Home Renovations"
              ],
              "priceRange": "$$"
            })
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
