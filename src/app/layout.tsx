import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Hannenkam Rise Ventures | Premium Creative Solutions for Businesses & Events",
    template: "%s | Hannenkam Rise Ventures",
  },
  description:
    "Malaysia's trusted creative and technology partner. Professional printing, media production, photobooth experiences and digital solutions — one company, endless possibilities.",
  keywords: [
    "jersey printing Malaysia",
    "photobooth services KL",
    "photography",
    "videography",
    "web development Malaysia",
    "event solutions",
    "media production",
    "corporate printing",
    "custom jersey",
    "Hannenkam Rise Ventures",
  ],
  authors: [{ name: "Hannenkam Rise Ventures" }],
  robots: "index, follow",
  openGraph: {
    title: "Hannenkam Rise Ventures | Premium Creative Solutions",
    description:
      "Professional printing, media production, photobooth experiences and digital solutions under one trusted Malaysian company.",
    type: "website",
    locale: "en_MY",
    siteName: "Hannenkam Rise Ventures",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}