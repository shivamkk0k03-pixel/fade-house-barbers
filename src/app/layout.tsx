import type { Metadata } from "next";
import { Zilla_Slab, Lora, Inter } from "next/font/google";
import "./globals.css";

const slab = Zilla_Slab({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-slab",
  display: "swap",
});

const serif = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fade House Barbers — Jayanagar, Bengaluru | Haircuts, Beard & Shaves",
  description:
    "Fade House Barbers in Jayanagar, Bengaluru. Classic cuts, skin fades, hot-lather shaves and beard sculpting. Book a chair online — walk-ins welcome.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${slab.variable} ${serif.variable} ${sans.variable} bg-paper font-serif text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
