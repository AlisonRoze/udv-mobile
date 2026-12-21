import type { Metadata, Viewport } from "next";
import { Kelly_Slab, Manrope } from "next/font/google";
import "./globals.css";

const kelly = Kelly_Slab({
  weight: "400",
  subsets: ["cyrillic", "latin"],
  variable: "--font-kelly",
});

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "UDV — свой герой",
  description:
    "Мобильный генератор персонажей: раса, класс, характеристики, экипировка и история. Сохрани героя в коллекцию.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#11131b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${kelly.variable} ${manrope.variable} h-full`}>
      <body className="min-h-dvh bg-[#07080d] font-[family-name:var(--font-body)] text-[#f0e6d4] antialiased">
        {children}
      </body>
    </html>
  );
}
