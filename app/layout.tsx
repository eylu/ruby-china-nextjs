import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruby China - Ruby 中文社区",
  description: "Ruby 中文社区",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}