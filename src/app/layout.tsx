import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kopi Lereng — Kopi Single Origin dari Lereng Gunung Arjuno",
  description:
    "Kopi arabika dan robusta pilihan dari kebun keluarga di 1.200 mdpl Gunung Arjuno. Dipetik merah, disangrai batch kecil, dan dikirim segar langsung ke cangkir Anda.",
  keywords: [
    "kopi single origin",
    "kopi Arjuno",
    "kopi lokal Malang",
    "roastery Batu",
    "Kopi Lereng",
  ],
  openGraph: {
    title: "Kopi Lereng — Kopi Single Origin dari Lereng Gunung Arjuno",
    description:
      "Arabika dan robusta dari kebun keluarga di 1.200 mdpl. Dipetik merah, disangrai batch kecil, dikirim segar.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
