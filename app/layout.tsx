import type { Metadata } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

const SITE_URL = "https://aiusagetools.com"; // ← update to your real domain once live

export const metadata: Metadata = {
  // ── Core ──────────────────────────────────────────────────────────────────
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AIUsageTools — 140+ Free AI Tools for Every Industry",
    template: "%s | AIUsageTools — Free AI Tools",
  },
  description:
    "AIUsageTools offers 140+ free AI tools organized by industry — Real Estate, Education, Restaurant, Marketing, Healthcare, Legal, Finance, HR, E-commerce, Content Creation & Productivity. No login, no credit card. Powered by open-source AI.",
  keywords: [
    "free AI tools",
    "AI tools for business",
    "free artificial intelligence tools",
    "AI for real estate",
    "AI for education",
    "AI for restaurants",
    "AI for marketing",
    "AI for healthcare",
    "AI for legal",
    "AI for finance",
    "AI for HR",
    "AI for ecommerce",
    "AI content creator tools",
    "productivity AI tools",
    "open source AI tools",
    "free ChatGPT alternative",
    "free AI writer",
    "free AI generator",
    "AI tools no signup",
    "AI tools no credit card",
  ],
  authors: [{ name: "AIUsageTools", url: SITE_URL }],
  creator: "AIUsageTools",
  publisher: "AIUsageTools",
  category: "Technology",
  classification: "AI Tools / Productivity",

  // ── Robots / Crawling ────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Open Graph (Facebook, LinkedIn, WhatsApp previews) ───────────────────
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "AIUsageTools",
    title: "AIUsageTools — 140+ Free AI Tools for Every Industry",
    description:
      "Free AI tools for Real Estate, Education, Restaurants, Marketing, Healthcare, Legal, Finance, HR, E-commerce, Content Creators & Productivity. No login, no credit card required.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "AIUsageTools — Free AI Tools for Every Industry",
        type: "image/png",
      },
    ],
  },

  // ── Twitter / X Card ─────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "AIUsageTools — 140+ Free AI Tools for Every Industry",
    description:
      "Purpose-built AI tools for Real Estate, Education, Restaurants, Marketing, Healthcare & more. Free, no login required.",
    images: [`${SITE_URL}/og-image.png`],
    creator: "@aihubtools",
  },

  // ── Canonical & Alternates ───────────────────────────────────────────────
  alternates: {
    canonical: SITE_URL,
  },

  // ── App / PWA Icons ──────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/favicon.svg",
    shortcut: "/favicon.svg",
  },

  // ── Web App Manifest ─────────────────────────────────────────────────────
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${display.variable} ${body.variable}`}>
      <head>
        {/* ── Canonical ── */}
        <link rel="canonical" href={SITE_URL} />

        {/* ── Favicon extras ── */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* ── Color / Theme ── */}
        <meta name="theme-color" content="#2f3cdb" />
        <meta name="color-scheme" content="light" />

        {/* ── Viewport ── */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />

      </head>
      <body className="min-h-full flex flex-col antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />

        {/* ── Schema.org JSON-LD Structured Data ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  url: SITE_URL,
                  name: "AIUsageTools",
                  description: "Free AI tools organized by industry — no login, no credit card required.",
                  publisher: { "@id": `${SITE_URL}/#organization` },
                  potentialAction: {
                    "@type": "SearchAction",
                    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/?s={search_term_string}` },
                    "query-input": "required name=search_term_string",
                  },
                },
                {
                  "@type": "Organization",
                  "@id": `${SITE_URL}/#organization`,
                  name: "AIUsageTools",
                  url: SITE_URL,
                  logo: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/og-image.png`,
                    width: 1200,
                    height: 630,
                  },
                  sameAs: [],
                },
                {
                  "@type": "WebPage",
                  "@id": `${SITE_URL}/#webpage`,
                  url: SITE_URL,
                  name: "AIUsageTools — 140+ Free AI Tools for Every Industry",
                  isPartOf: { "@id": `${SITE_URL}/#website` },
                  about: { "@id": `${SITE_URL}/#organization` },
                  description:
                    "AIUsageTools offers 140+ free AI tools for Real Estate, Education, Restaurants, Marketing, Healthcare, Legal, Finance, HR, E-commerce, Content Creators & Productivity.",
                },
                {
                  "@type": "SoftwareApplication",
                  name: "AIUsageTools",
                  applicationCategory: "BusinessApplication",
                  operatingSystem: "Web Browser",
                  offers: {
                    "@type": "Offer",
                    price: "0",
                    priceCurrency: "USD",
                  },
                },
              ],
            }),
          }}
        />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-H39F1038PS"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-H39F1038PS');`}
        </Script>

        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7407560506101366"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}
