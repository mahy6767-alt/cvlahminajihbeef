import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CV LAHMINAJIH BEEF - Perdagangan Besar Daging dan Daging Olahan",
  description: "CV LAHMINAJIH BEEF adalah perusahaan perdagangan besar daging dan daging olahan terpercaya di Pringsewu, Lampung. Menyediakan produk daging berkualitas tinggi dengan harga kompetitif.",
  keywords: ["CV LAHMINAJIH BEEF", "daging sapi", "daging olahan", "perdagangan daging", "Pringsewu", "Lampung", "daging berkualitas", "supplier daging"],
  authors: [{ name: "CV LAHMINAJIH BEEF" }],
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "CV LAHMINAJIH BEEF - Supplier Daging Terpercaya",
    description: "Perusahaan perdagangan besar daging dan daging olahan terpercaya di Pringsewu, Lampung",
    url: "https://lahminajihbeef.com",
    siteName: "CV LAHMINAJIH BEEF",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CV LAHMINAJIH BEEF - Supplier Daging Terpercaya",
    description: "Perusahaan perdagangan besar daging dan daging olahan terpercaya di Pringsewu, Lampung",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="facebook-domain-verification" content="5fc67k8a6jm2dn0vhimgaqjb8nymhq" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
