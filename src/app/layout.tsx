import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Solace Invoice",
  description: "Create quotations, invoices and receipts from your phone.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-slate-100 text-slate-900`}>
        <header className="bg-[#195682] px-4 py-3 text-lg font-bold text-white">
          <Link href="/">Solace Invoice</Link>
        </header>
        <main>{children}</main>
        <footer className="p-4 text-center text-sm">
          <Link href="/privacy" className="text-[#195682] underline">Privacy notice</Link>
        </footer>
      </body>
    </html>
  );
}
