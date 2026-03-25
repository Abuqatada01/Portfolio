import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abu Qatada Siddiqui — Full Stack Developer",
  description: "Full Stack Web Developer crafting scalable digital products",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
