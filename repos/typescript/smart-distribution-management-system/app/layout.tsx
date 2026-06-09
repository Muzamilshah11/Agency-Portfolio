import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Provider from "@/components/Provider";
import { SettingsProvider } from "@/app/contexts/SettingsContext";
import { Toaster } from 'react-hot-toast'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Smart Distribution Management System",
  description: "Wholesale business management platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} font-sans antialiased`} suppressHydrationWarning={true}>
        <SettingsProvider>
          <Provider>{children}</Provider>
        </SettingsProvider>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}