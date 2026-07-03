import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Erudite Researchers | Advancing Knowledge",
  description: "High-impact educational research and innovative learning solutions by Erudite Researchers.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}