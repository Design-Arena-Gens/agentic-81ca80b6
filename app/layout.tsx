import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neptune Business Plan Data Sheet",
  description: "PDF-ready data sheet for Neptune business plan with Piktochart-friendly layout."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
