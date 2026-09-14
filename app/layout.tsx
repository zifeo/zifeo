import "./globals.css";
import { Nunito } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { loadSiteDescription } from "@/content/description";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--nunito-sans-font",
  display: "swap",
});

export const metadata = {
  title: "Teo Stocco",
  description: loadSiteDescription(),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${nunito.className} bg-white flex flex-col gap-16`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
