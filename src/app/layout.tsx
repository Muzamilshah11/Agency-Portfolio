import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { SiteShell } from "@/components/layout/site-shell";
import { CursorGlow } from "@/components/shared/cursor-glow";
import { SITE_CONFIG } from "@/lib/constants";
import "@fontsource-variable/geist/index.css";
import "@fontsource-variable/geist-mono/index.css";
import "@fontsource-variable/noto-nastaliq-urdu/index.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  authors: [{ name: SITE_CONFIG.owner }],
  creator: SITE_CONFIG.owner,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    creator: "@muzammil_shah",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "theme-color": "#020617",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
};

const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
const hasValidClerkKey =
  clerkPublishableKey && clerkPublishableKey.startsWith("pk_") && !clerkPublishableKey.includes("placeholder");

function AppBody({ children }: { children: React.ReactNode }) {
  return (
    <body className="min-h-dvh antialiased" suppressHydrationWarning>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange
      >
        <SiteShell>
          <CursorGlow />
          {children}
        </SiteShell>
      </ThemeProvider>
    </body>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://img.clerk.com" />
        <link rel="dns-prefetch" href="https://img.clerk.com" />
      </head>
      {hasValidClerkKey ? (
        <ClerkProvider publishableKey={clerkPublishableKey}>
          <AppBody>{children}</AppBody>
        </ClerkProvider>
      ) : (
        <AppBody>{children}</AppBody>
      )}
    </html>
  );
}
