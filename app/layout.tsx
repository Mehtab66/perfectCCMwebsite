import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { indexable, site } from "@/lib/site";

// Inter: the font the app's screens use. Served from this site, no request to Google.
const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

// Plus Jakarta Sans: the app's fallback font.
const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
  // Only used if Inter fails to load, so it isn't downloaded up front.
  preload: false,
});


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Chronic Care Management Software`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "Healthcare software",
  // Search Console and Bing Webmaster Tools ownership checks (HTML tag method). Set these in Vercel;
  // nothing is added to the page while they are empty.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: site.url,
    title: `${site.name} | Chronic Care Management Software`,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: `${site.name} | Chronic Care Management Software`, description: site.description },
  robots: indexable
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#14A38B",
  width: "device-width",
  initialScale: 1,
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/icon-512.png`,
  email: site.email,
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, availableLanguage: "English" },
  description: site.description,
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "en-US",
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-teal-darker focus:shadow">
          Skip to content
        </a>
        <JsonLd data={organization} />
        <JsonLd data={website} />
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
              {/* Turn on Web Analytics in Vercel first, then set NEXT_PUBLIC_ANALYTICS=on; otherwise the script would 404. */}
        {process.env.NEXT_PUBLIC_ANALYTICS === "on" ? <Analytics /> : null}
      </body>
    </html>
  );
}
