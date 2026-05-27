import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modern Banking",
  description: "A responsive modern banking hero UI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
