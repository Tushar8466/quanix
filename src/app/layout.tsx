import type { Metadata } from "next";
import { Geist, Geist_Mono, Tourney } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const tourney = Tourney({
  variable: "--font-tourney",
  subsets: ["latin"],
  weight: "900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quanix",
  description: "Autonomous Trading Intelligence • Powered by Agentic Models",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${tourney.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-white/15 selection:text-white antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
