import type { Metadata } from "next";
import { Shrikhand, Patrick_Hand } from "next/font/google";
import "@/styles/globals.css";

const shrikhand = Shrikhand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-retro",
  display: "swap",
});

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aman Bangre — Mechanical Engineer",
  description:
    "Mechanical Engineering portfolio of Aman Manoj Bangre — CAD, CFD, and Thermal Systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${shrikhand.variable} ${patrickHand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
