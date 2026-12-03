import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Realty Vision Mastery Academy™ | Monique Carter",
  description:
    "The Premier Business Academy for Real Estate Professionals. Think Like a CEO. Build Like a CEO. Lead Like a CEO.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <Script
          src="https://link.msgsndr.com/js/external-tracking.js"
          data-tracking-id="tk_7a1ad95cd60845cd8a4cc5759e609689"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
