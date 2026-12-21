import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grisan Universe — Game World",
  description:
    "Dunia permainan 3D edukasi: jelajahi Lounge, jawab tantangan, dan mainkan Racing."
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
