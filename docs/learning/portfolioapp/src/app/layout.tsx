import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muzammil Shah - AI Engineer",
  description: "Professional portfolio of Muzammil Shah, AI Engineer with 6+ Years in AI & IT",
  openGraph: {
    title: "Muzammil Shah - AI Engineer",
    description: "Professional portfolio of Muzammil Shah, AI Engineer with 6+ Years in AI & IT",
    url: "https://muzammilshah.com",
    siteName: "Muzammil Shah Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muzammil Shah - AI Engineer",
    description: "Professional portfolio of Muzammil Shah, AI Engineer with 6+ Years in AI & IT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-portfolio min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
