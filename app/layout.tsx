import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StickyTask",
  description: "A minimal sticky note task tracker",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-stone-100 text-stone-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
