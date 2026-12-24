import type { Metadata, Viewport } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import { identity, reel } from "@/src/content";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin", "latin-ext"], weight: ["500", "600"], variable: "--font-outfit" });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["italic"], weight: ["400"], variable: "--font-playfair" });

const title = `${identity.name} | ${identity.title}`;
const description = `${identity.name}: ${identity.role}. ${reel.craft.join(" ")}, reconcile accounts and keep client records organised. ${identity.location}.`;

export const metadata: Metadata = {
  metadataBase: new URL(identity.url),
  title,
  description,
  openGraph: { title, description, url: identity.url, siteName: identity.name, type: "website" },
  twitter: { card: "summary_large_image", title: identity.name, description },
};

export const viewport: Viewport = {
  themeColor: "#f0eeea",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
