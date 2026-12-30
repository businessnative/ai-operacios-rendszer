import type { Metadata } from "next";
import Script from "next/script";
import { Figtree, Newsreader, IBM_Plex_Mono } from "next/font/google";
import { BRAND } from "../lib/brand";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
  display: "swap",
});

const newsreader = Newsreader({
  weight: "400",
  style: "normal", // headings are upright serif, never italic
  subsets: ["latin", "latin-ext"],
  variable: "--font-newsreader",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-plex-mono",
  display: "swap",
});
import { Navbar } from "../components/layout/navbar";
import { Footer } from "../components/layout/footer";
import { ChromeGate } from "../components/layout/chrome-gate";
import { FxRoot, FX_BOOT_SCRIPT } from "../components/fx/fx-root";
import "../styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.orma.example"),
  title: {
    default: `${BRAND.fullName} — ${BRAND.tagline}`,
    template: `%s — ${BRAND.fullName}`,
  },
  description: BRAND.description,
  keywords: [
    "Orma Studio",
    "AI Operations",
    "havidíjas AI retainer",
    "solo szolgáltató AI",
    "AI ügynök magyar",
    "ügyfélszerzés automatizáció",
    "kiszolgálás AI",
    "magyar AI szolgáltatás",
    "Porta agent",
    "AI háttér automatizáció",
  ],
  authors: [{ name: "Orma Studio", url: "https://www.orma.example" }],
  creator: "Orma Studio",
  publisher: "Orma Studio",
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${BRAND.fullName} — ${BRAND.tagline}`,
    description: BRAND.description,
    url: "/",
    siteName: BRAND.fullName,
    locale: "hu_HU",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${BRAND.fullName} — ${BRAND.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.fullName} — ${BRAND.tagline}`,
    description: BRAND.description,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND.fullName,
  url: `https://${BRAND.domain}`,
  description: BRAND.descriptionLong,
  founder: {
    "@type": "Person",
    name: BRAND.founder.name,
    email: BRAND.founder.email,
  },
  inLanguage: "hu",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="hu"
      className={`${figtree.variable} ${newsreader.variable} ${plexMono.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-page-bg text-fg font-sans antialiased overflow-x-hidden">
        {/* Enables the pre-reveal states before first paint (motion layer). */}
        <Script id="fx-boot" strategy="beforeInteractive">
          {FX_BOOT_SCRIPT}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <a
          href="#main-content"
          className="sr-only rounded-btn focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-accent focus:text-accent-fg focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        >
          Tartalomhoz ugrás
        </a>
        <ChromeGate>
          <Navbar />
        </ChromeGate>
        <main id="main-content">{children}</main>
        <ChromeGate>
          <Footer />
        </ChromeGate>
        <FxRoot />
      </body>
    </html>
  );
}
