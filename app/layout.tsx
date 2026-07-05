import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "ADMIN PC — O'zbekistondagi yirik kompyuter do'koni",
  description:
    "Gaming va kuchli kompyuterlar, sifatli periferiyalar va ishonchli xizmatlar. ADMIN PC — O'zbekistondagi eng yirik kompyuter do'koni.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className={`${inter.variable} ${sora.variable} ${jbmono.variable}`}>
      <body className="font-body bg-base text-white antialiased">
        {children}
      </body>
    </html>
  );
}
