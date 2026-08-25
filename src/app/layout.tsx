import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "RJ Store",
    template: "%s | RJ Store",
  },
  description: "RJ Store full-stack ecommerce app for daily essentials.",
  openGraph: {
    title: "RJ Store",
    description: "Shop groceries, household, and essential products from RJ Store.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-zinc-50 text-zinc-900">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
