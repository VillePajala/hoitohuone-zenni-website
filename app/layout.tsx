import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Hoitohuone Zen'ni - Energiahoitoa Lappeenrannassa",
  description:
    "Energeettistä jäsenkorjausta, kivunhoitoa ja mielen hyvinvoinnin tukea Lappeenrannassa ja etähoitona. Varaa aika verkossa.",
};

export const viewport: Viewport = {
  themeColor: "#2b2060",
};

// First wave: single page. Sidebar/MobileNav come back when the other pages are ready.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fi" className="scroll-smooth">
      <body className={`${inter.variable} ${cormorant.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
