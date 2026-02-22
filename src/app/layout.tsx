import type { Metadata } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import GameOfLife from "@/components/GameOfLife";

import Header from "@/components/Header";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Aryan Mahajan",
  description: "Developer, writer, builder. Projects and unfiltered thoughts on AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} ${cormorant.variable} antialiased`}>
        <GameOfLife />
        <div className="content-layer min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-sm">
            <div className="max-w-3xl mx-auto px-6 py-8 text-center text-sm text-[var(--muted)]">
              <p>&copy; {new Date().getFullYear()} Aryan Mahajan</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
