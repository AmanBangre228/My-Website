import type { Metadata } from "next";
import { Shrikhand, Patrick_Hand, Plus_Jakarta_Sans } from "next/font/google";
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

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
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
    <html
      lang="en"
      className={`${shrikhand.variable} ${patrickHand.variable} ${plusJakarta.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
