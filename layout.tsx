import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Priyo Fashion | Your Style, Your Choice",
  description: "Discover fashion, gadgets, accessories and everyday essentials at Priyo Fashion."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
