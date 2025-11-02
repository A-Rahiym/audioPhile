import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BrandStory } from "@/components/BrandStory";
import { AppProviders } from "./Providers"; // ✅ import

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200","300","400","500","600","700","800"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Audiophile Store",
  description: "High-end audio gear",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <AppProviders> {/* ✅ wrap everything inside */}
          <Header />
          {children}
          <BrandStory />
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
