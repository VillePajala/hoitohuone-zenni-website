import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import MobileNav from "./components/MobileNav";
import Footer from "./components/Footer";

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
  // Real domain, so Google treats hoitohuonezenni.com as the main address (not the vercel.app one).
  metadataBase: new URL("https://hoitohuonezenni.com"),
  title: { default: "Hoitohuone Zen'ni", template: "%s | Hoitohuone Zen'ni" },
  // Text shown under the link in Google results and in link previews. Same as the front page subtitle.
  description: "Kokonaisvaltaista hyvinvointia keholle ja mielelle",
  openGraph: {
    title: "Hoitohuone Zen'ni",
    description: "Kokonaisvaltaista hyvinvointia keholle ja mielelle",
    locale: "fi_FI",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2b2060",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fi">
      <body className={`${inter.variable} ${cormorant.variable} antialiased`}>
        <Sidebar />
        <MobileNav />

        <main className="min-h-screen bg-white lg:ml-64 pt-16 lg:pt-0">
          <div className="max-w-4xl mx-auto px-6 py-12 lg:px-12 lg:py-16">
            {children}
            <Footer />
          </div>
        </main>
      </body>
    </html>
  );
}
