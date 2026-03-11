import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AInvite — Convites Digitais que Encantam",
  description: "Crie convites digitais deslumbrantes para casamentos, aniversários, festas e eventos corporativos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
