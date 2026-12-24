import type { Metadata, Viewport } from "next";
import { Albert_Sans, Familjen_Grotesk } from "next/font/google";
import type { Lang } from "./projects";
import "./globals.css";

const body = Albert_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const display = Familjen_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#2350f5",
};

export function pageMetadata(lang: Lang, title: string, description: string): Metadata {
  const path = lang === "de" ? "/" : "/en";
  const images = [{ url: `/og-${lang}.png`, width: 1200, height: 630, alt: title }];
  return {
    metadataBase: new URL("https://sivave.vercel.app"),
    title,
    description,
    icons: { icon: "/favicon.svg" },
    alternates: { canonical: path, languages: { de: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Sivave",
      locale: lang === "de" ? "de_DE" : "en_GB",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body className={`${body.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
