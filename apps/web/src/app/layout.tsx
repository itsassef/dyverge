import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dyverge Demo",
  description: "Unified executive, operations, and research analyst demo surfaces",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
