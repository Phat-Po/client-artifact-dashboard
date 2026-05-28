import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Market Entry — Artifact Dashboard",
  description: "Client-facing market entry analysis dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ height: "100%" }}>
      <body suppressHydrationWarning style={{ height: "100%", margin: 0 }}>{children}</body>
    </html>
  );
}
