import "./globals.css";
import { Nunito } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { loadSiteBadge, loadSiteDescription } from "@/content/description";
import { siteUrl } from "@/env";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--nunito-sans-font",
  display: "swap",
});

const description = loadSiteDescription();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Teo Stocco",
    template: "%s | Teo Stocco",
  },
  description,
  authors: [{ name: "Teo Stocco", url: siteUrl }],
  creator: "Teo Stocco",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en",
    url: siteUrl,
    siteName: "Teo Stocco",
    title: "Teo Stocco",
    description,
  },
};

function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Teo Stocco",
    url: siteUrl,
    jobTitle: loadSiteBadge(),
    description,
    sameAs: ["https://github.com/zifeo", "https://linkedin.com/in/zifeo"],
  };

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from repository content only
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${nunito.className} bg-white flex flex-col gap-16`}>
        <JsonLd />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
