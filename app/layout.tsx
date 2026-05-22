import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Five Below TikTok Shop Prototype",
  description: "Marketplace-native TikTok Shop and UGC storefront prototype"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
