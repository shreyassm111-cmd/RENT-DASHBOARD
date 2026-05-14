import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BHELARI COMPLEX - Rental Dashboard",
  description: "Property rental management dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
