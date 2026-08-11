import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Jost } from "next/font/google";
import "@/src/marketing/aimee/marketing-base.css";
import "@/src/marketing/aimee/aimee.css";

// Aimee's display face, read off the "Hi, I'm Aimee." cover at full resolution
// (2026-08-11): a Futura-line geometric sans set light and wide. Pointed apex on
// the A, perfectly circular e with a horizontal bar, fully round m arches,
// uniform stroke weight, generous tracking. Jost is the closest free Futura
// revival. Inter carries body copy.
const displayFont = Jost({
  subsets: ["latin"],
  variable: "--aimee-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--aimee-font",
  display: "swap",
});

export const metadata: Metadata = {
  // Canonical deploy origin (resolves OG/twitter image URLs).
  metadataBase: new URL("https://bar-for-aimee.vercel.app"),
  title: "Bar Moshe, for Aimee",
  description:
    "I build the orchestration layer agents actually run on. Public, openable proof, put in front of Aimee.",
  // Private application page, never index it.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  // Aimee's flat brand blue.
  themeColor: "#08319d",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <body>
        {/* Visit beacon: reports one hit per session to the bar-for-companies
            gallery. data-bar-for-id is re-slugged by new-bar-for.mjs. */}
        <Script
          src="https://bar-for-companies.vercel.app/track.js"
          data-bar-for-id="aimee"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
