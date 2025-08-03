import type React from "react";
import type { Metadata } from "next";
import { Libre_Baskerville } from "next/font/google";
import "./globals.css";

const playfair = Libre_Baskerville({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Yaroslav Karasevych - Full Stack Developer",
  description:
    "Portfolio of Yaroslav Karasevych, a passionate full stack developer specializing in modern web technologies.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={playfair.variable}>
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}
