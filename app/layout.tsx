import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Caveat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Ateliér Janoušková — kurzy malování v Čáslavi",
  description:
    "Kurzy malování pro dospělé v Čáslavi. Akvarel, kresba, akryl a plenér — pro začátečníky i pokročilé. Materiály v ceně.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${caveat.variable} antialiased bg-bg text-text font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
