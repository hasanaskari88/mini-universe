import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grisan Universe — Belajar, Bermain, Bertualang",
  description:
    "Dunia virtual edukatif untuk belajar, menyelesaikan tantangan, dan bermain bersama."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
