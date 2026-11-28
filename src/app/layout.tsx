import type { Metadata } from "next";
import { Marcellus, Hanken_Grotesk } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

// ── Font Configuration ───────────────────────────────────────────────
const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// ── Site Metadata ────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: "Realty Vision Mastery Academy™",
    template: "%s | Realty Vision Mastery Academy™",
  },
  description:
    "The premier executive education platform for real estate professionals. $643M+ in total sales. 28+ years of proven leadership. 2024 BBB Torch Award Winner.",
  keywords: [
    "real estate education",
    "real estate academy",
    "real estate mastery",
    "real estate coaching",
    "real estate agent training",
    "luxury real estate",
    "real estate technology",
    "GCI growth",
  ],
  authors: [{ name: "Realty Vision Mastery Academy" }],
  robots: "index, follow",
};

// ── Root Layout ──────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${hankenGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
