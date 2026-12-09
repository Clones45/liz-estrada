import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import { SITE_URL, SITE_NAME, toJsonLd } from "@/lib/seo";
import { siteJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Liz Estrada | Visalia Mortgage Loan Officer | NMLS 1514454",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Liz Estrada (NMLS #1514454) is a mortgage loan officer in Visalia, CA, serving the Central Valley, plus credit repair and business funding nationwide.",
  keywords: [
    "mortgage solutions",
    "credit repair",
    "business funding",
    "financial expert",
    "Liz Estrada",
    "home loans",
    "credit restoration",
    "business lines of credit",
    "nationwide mortgage specialist",
    "credit repair all 50 states",
    "business funding nationwide",
    "mortgage help all states",
    "financial entrepreneur",
    "NMLS 1514454",
  ],
  icons: {
    icon: [
      { url: "/logo-6_transparent.png", type: "image/png" },
    ],
    apple: [
      { url: "/logo-6_transparent.png", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: "Liz Estrada | Visalia Mortgage Loan Officer | NMLS 1514454",
    description:
      "Liz Estrada (NMLS #1514454) is a mortgage loan officer in Visalia, CA, serving the Central Valley, plus credit repair and business funding nationwide.",
    images: [
      {
        url: "/logo-6.png",
        width: 800,
        height: 600,
        alt: "Liz Estrada Financial",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Montserrat:wght@400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Site-wide structured data: Person + FinancialService + WebSite (lib/schema.ts) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(siteJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <Nav />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6a219df59372a70f7d82f59b"
          data-source="WEB_USER"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
