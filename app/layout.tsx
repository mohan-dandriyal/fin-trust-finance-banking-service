import type { Metadata } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import { SiteData } from "@/types/template.type";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const display = DM_Serif_Display({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = SiteData.metadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={SiteData.language}
      className={`${manrope.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
