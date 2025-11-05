import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Automation for Small Business - Complete 2025 Guide",
  description: "Transform your business with AI automation. A comprehensive guide to implementing artificial intelligence in your small business operations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
