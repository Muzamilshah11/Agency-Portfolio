import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LuxeCarry | Premium Luxury Handbags & Wallets",
  description:
    "Discover curated luxury handcrafted handbags and men's wallets. Premium quality leather accessories for the discerning individual.",
  keywords: ["luxury handbags", "premium wallets", "leather goods", "fashion accessories"],
  openGraph: {
    title: "LuxeCarry | Premium Luxury Handbags & Wallets",
    description:
      "Discover curated luxury handcrafted handbags and men's wallets.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-offwhite">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}