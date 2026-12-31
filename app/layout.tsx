import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/motion-provider";
import { TopLoader } from "@/components/top-loader";
import "./globals.css";
import Script from "next/script";

// Cal Sans 2 by Mark Davis (SIL OFL 1.1, see app/fonts/OFL.txt), cut down to the
// Latin set. One variable file covers every weight and size on the site.
const calSans = localFont({
  src: "./fonts/CalSans.woff2",
  weight: "400 700",
  variable: "--font-cal-sans",
  display: "swap",
});

const siteUrl = "https://seltrax.com";
const title =
  "Seltrax: Online Store Builder for Pakistan | Themes, COD & Couriers Built In";
const description =
  "Build your online store in Pakistan with themes, cash-on-delivery checkout, courier dispatch and analytics built in. No plugins, no code, Rs 1,999/month flat.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Seltrax",
  keywords: [
    "Seltrax",
    "online store builder",
    "ecommerce platform",
    "Shopify alternative",
    "WooCommerce alternative",
    "build online store",
    "ecommerce Pakistan",
  ],
  alternates: {
    canonical: "/",
  },
  // Icons come from the file conventions app/icon.png and app/apple-icon.png.
  // Don't add an `icons` field here: Next drops file-based icons whenever
  // metadata.icons is set (see lib/metadata/resolve-metadata.js).
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Seltrax",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Seltrax",
      url: siteUrl,
      logo: `${siteUrl}/Seltrax.png`,
    },
    {
      "@type": "SoftwareApplication",
      name: "Seltrax",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: siteUrl,
      description,
      offers: {
        "@type": "Offer",
        price: "1999",
        priceCurrency: "PKR",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "1999",
          priceCurrency: "PKR",
          unitText: "MONTH",
        },
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={calSans.variable}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LD6SF4KEX4"
          strategy="afterInteractive"
        />

        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LD6SF4KEX4');
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="bg-canvas text-ink antialiased">
        {/* Each page's hero renders the fixed header (components/home/navbar.tsx). */}
        <TopLoader />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
