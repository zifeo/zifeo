import "./globals.css";
import { Nunito } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json_ld";
import { loadSiteBadge, loadSiteDescription } from "@/content/description";
import { feed } from "@/content/seo";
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
      ...feed,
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
    images: { url: "/og.png", width: 1200, height: 630 },
  },
  twitter: { card: "summary_large_image" },
};

const person = {
  "@type": "Person",
  name: "Teo Stocco",
  url: siteUrl,
  jobTitle: loadSiteBadge(),
  description,
  sameAs: ["https://github.com/zifeo", "https://linkedin.com/in/zifeo"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${nunito.className} bg-white flex flex-col gap-16`}>
        <JsonLd data={person} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
