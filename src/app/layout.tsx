import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import PrivacyConsent from "@/components/PrivacyConsent";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://medicalbillreader.com"),
  title: "How Can AI Help Explain a Medical Bill? (2026)",
  description: "See how Medical Bill Reader organizes legible bill and EOB fields into a plain-language report, with one limited free analysis when eligible.",
  keywords: "medical bill reader, understand medical bill, EOB explanation, medical billing codes, CPT codes, insurance EOB, billing errors",
  authors: [{ name: "Jason Ramirez" }],
  alternates: {
    canonical: "https://medicalbillreader.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large" as const,
      "max-video-preview": -1,
    },
  },
  other: {
    "msvalidate.01": "C4C9B6256BDEDED169E4DE01CA953390",
    "google-site-verification": "mcxrvS-mdjf8xOfnWYi-tTavwcBPGWaDguoY1EjIidw",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/favicon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/favicon-180.png", sizes: "180x180" },
  },
  openGraph: {
    title: "How Can AI Help Explain a Medical Bill? (2026)",
    description: "See how Medical Bill Reader organizes legible bill and EOB fields into a plain-language report and questions to verify.",
    url: "https://medicalbillreader.com",
    siteName: "Medical Bill Reader",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "MedicalBillReader" }],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Medical Bill Reader",
  url: "https://medicalbillreader.com",
  description:
    "AI-assisted tool that organizes visible billing codes, charges, and insurance fields from supported medical bills and EOBs.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "support@medicalbillreader.com",
    url: "https://medicalbillreader.com/contact",
  },
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Medical Bill Reader",
  url: "https://medicalbillreader.com",
  description:
    "Upload a supported medical bill or EOB for an AI-generated report of billing codes, charges, insurance fields, and patterns to verify.",
};

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Medical Bill Reader",
  url: "https://medicalbillreader.com",
  description:
    "Upload a supported medical bill or EOB for an AI-generated report of billing codes, charges, insurance fields, and patterns to verify.",
  applicationCategory: "HealthApplication",
  operatingSystem: "All",
  author: {
    "@type": "Person",
    name: "Jason Ramirez",
    jobTitle: "Web Professional and Product Founder",
    url: "https://medicalbillreader.com/about",
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
  (function() {
    try {
      var s = localStorage.getItem('theme');
      var m = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var t = s || (m ? 'dark' : 'light');
      document.documentElement.classList.add(t);
    } catch(e) {}
  })();
` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
        />
        <script defer src="https://yfd-umami.vercel.app/script.js" data-website-id="12e74d6a-1688-4555-befb-d4321a492b66"></script>
      </head>
      <body className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-teal-700 focus:text-white focus:rounded">
          Skip to main content
        </a>
        {children}
        <Footer />
        <PrivacyConsent />
      </body>
    </html>
  );
}
