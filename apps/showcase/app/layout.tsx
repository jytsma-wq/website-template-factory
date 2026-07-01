import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Website Template Factory",
  description: "Showcase foundation for premium website template categories."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
