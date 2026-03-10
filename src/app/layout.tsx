import type { Metadata } from "next"; import { Inter } from "next/font/google"; import "./globals.css";
const inter = Inter({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: { default: "TikTok Growth Guide — Grow From 0 to 10K (2026)", template: "%s | TikTok Growth Guide" },
  description: "Free TikTok growth guides for 2026: how to grow from 0 followers, viral content strategy, posting schedules and algorithm tips that actually work.",
  metadataBase: new URL("https://tiktokgrowthguide.com"),
  openGraph: { siteName: "TikTok Growth Guide", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className={inter.className}>{children}</body></html>);
}
