import type { Metadata } from "next";
import { IranianSans } from "./utils/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Dashboard",
  description: "Smart document management system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${IranianSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
