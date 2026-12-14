import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BatchPosterModal } from "@/components/BatchPosterModal";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { siteConfig } from "@/data/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#b91c1c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Online German Classes A1–B1 | German With Gaurav",
  description: siteConfig.description,
  verification: {
    google: siteConfig.googleSiteVerification,
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
  keywords: [
    "learn German online",
    "German classes online India",
    "German classes in Mumbai",
    "German A1 course",
    "German A2 course",
    "German B1 course",
    "Goethe exam preparation",
    "German for study abroad",
    "German for nurses",
    "German for engineers",
    "German for healthcare professionals",
    "Gaurav Raghuvanshi",
  ],
  authors: [{ name: "Gaurav Raghuvanshi", url: siteConfig.url }],
  creator: "Gaurav Raghuvanshi",
  publisher: "German With Gaurav",
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Online German Classes A1–B1 | German With Gaurav",
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "German With Gaurav - Online German Language Courses A1 to B1",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online German Classes A1–B1 | German With Gaurav",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || siteConfig.ga4MeasurementId;

  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${montserrat.variable} h-full scroll-smooth overflow-x-hidden`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text)] antialiased font-sans overflow-x-hidden">
        {/* Google Analytics 4 (replace [PLACEHOLDER_GA4_MEASUREMENT_ID] or set NEXT_PUBLIC_GA_MEASUREMENT_ID) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}');
          `}
        </Script>

        <Navbar />
        <main className="flex-1 w-full overflow-x-hidden">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <BatchPosterModal />
      </body>
    </html>
  );
}
