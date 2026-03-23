import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Маркетинговый Аудит | Масштабирование Бизнеса",
  description: "Аудит вашего бизнеса для увеличения выручки свыше 10 миллионов тенге",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50`}
      >
        <div className="max-w-[500px] mx-auto min-h-screen bg-grid-pattern relative shadow-2xl overflow-x-hidden flex flex-col font-sans">
          {children}
        </div>
      </body>
    </html>
  );
}
