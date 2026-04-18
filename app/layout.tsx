import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "株式会社Nexora | ITコンサルティング・システム開発",
  description: "Nexoraは企業のデジタル変革を支援するITコンサルティング会社です。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
