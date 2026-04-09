import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PublicLayout from "@/components/PublicLayout";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-headline",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const manropeLabel = Manrope({
  variable: "--font-label",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fox Travel - Sewa Kendaraan Premium",
  description: "Sewa Kendaraan Termudah & Terlengkap",
};

import { SettingsProvider } from "@/contexts/SettingsContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`light ${plusJakartaSans.variable} ${manrope.variable} ${manropeLabel.variable}`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-surface font-body text-on-surface antialiased">
        <SettingsProvider>
          <PublicLayout>
            {children}
          </PublicLayout>
        </SettingsProvider>
      </body>
    </html>
  );
}
