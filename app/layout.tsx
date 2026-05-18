import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "株式会社Nexora | ITコンサルティング・システム開発",
  description:
    "Nexoraは企業のデジタル変革を支援するITコンサルティング会社です。戦略立案からシステム開発・運用まで一気通貫で対応します。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={`${dmSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
