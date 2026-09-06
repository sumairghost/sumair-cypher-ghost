import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { SITE } from "@/data/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.seo.title,
  description: SITE.seo.description,
  keywords: [
    "Sumair",
    "Cypher Ghost",
    "developer portfolio",
    "AI experiments",
    "calisthenics",
    "creative technology",
    "personal archive",
  ],
  authors: [{ name: "Sumair" }],
  creator: "Sumair",
  openGraph: {
    title: SITE.seo.title,
    description: SITE.seo.description,
    url: "/",
    siteName: "SUMAIR — CYpher Ghost",
    type: "website",
    images: [
      {
        url: "/images/hero-texture.png",
        width: 1440,
        height: 720,
        alt: "Dark walnut panel wall with warm brass light falloff",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.seo.title,
    description: SITE.seo.description,
    images: ["/images/hero-texture.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0907",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-ink font-sans text-ivory antialiased">
        <SmoothScroll>{children}</SmoothScroll>
        <CustomCursor />
      </body>
    </html>
  );
}
