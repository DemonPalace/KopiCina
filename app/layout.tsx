import type { Metadata } from "next";
import "./globals.css";
import { EB_Garamond } from "next/font/google";
import SiteNav from "@/components/site-nav";

const ebGaramond = EB_Garamond({ subsets: ["latin"], variable: "--font-eb-garamond" });

export const metadata: Metadata = {
  title: "KopiCina | Kopi dengan cerita",
  description:
    "Nikmati kopi terbaik dengan cita rasa yang tak terlupakan di KopiCina.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${ebGaramond.variable} font-[family-name:var(--font-eb-garamond)]`}>
      <body><SiteNav />{children}</body>
    </html>
  );
}
