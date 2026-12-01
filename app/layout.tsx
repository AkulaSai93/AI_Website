import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

// Google Sans Flex is not in next/font's catalogue yet, so it loads from Google Fonts directly
const fontHref = "https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@300..700&display=swap";

const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "Nova | One AI platform for every workflow",
  description:
    "LMS, CMS, CRM and AI calling agents engineered as one intelligent suite for teams that scale.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geistMono.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={fontHref} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
