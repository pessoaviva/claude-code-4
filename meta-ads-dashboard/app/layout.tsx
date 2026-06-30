import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dashboard Meta Ads — Ele Volta?",
  description:
    "Performance das campanhas Meta Ads do produto Ele Volta? (Método das 3 Cartas).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="text-slate-100 antialiased">{children}</body>
    </html>
  );
}
