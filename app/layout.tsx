import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nutrición Studio",
  description: "Producción de contenido visual y editorial con fundamento científico",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <nav className="border-b border-black/10 px-6 py-4 flex gap-6 text-sm">
          <Link href="/" className="font-semibold">Nutrición Studio</Link>
          <Link href="/carruseles">Carruseles</Link>
          <Link href="/miniaturas">Miniaturas</Link>
          <Link href="/ideas">Ideas</Link>
          <Link href="/guiones">Guiones</Link>
          <Link href="/historias">Historias</Link>
        </nav>
        <main className="px-6 py-8 max-w-6xl mx-auto">{children}</main>
      </body>
    </html>
  );
}
