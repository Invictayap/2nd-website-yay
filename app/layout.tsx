import type { Metadata } from "next";
import { Nunito, Press_Start_2P } from "next/font/google";
import { content } from "@/data/content";
import "./globals.css";

const pixelFont = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

const bodyFont = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: content.siteTitle,
  description: content.about.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${pixelFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="min-h-full bg-cream font-body text-plum">{children}</body>
    </html>
  );
}
