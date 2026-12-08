import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { MARCA } from "@/config/marca";

// Tipografías servidas desde el repo: la compilación no depende de Google (ver src/app/fonts/LICENCIAS.md).
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const grotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-grotesk",
  weight: "300 700",
  display: "swap",
});

const titulo = `${MARCA.nombre} — Tus facturas, varias ofertas`;
const descripcion = `${MARCA.nombre} conecta a empresas que facturan con financieras y ejecutivas de factoring. Publica tus facturas, recibe ofertas y elige con quién conversar. Preregistro abierto.`;

export const metadata: Metadata = {
  metadataBase: new URL(MARCA.url),
  title: titulo,
  description: descripcion,
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: MARCA.nombre,
    title: titulo,
    description: descripcion,
    url: "/",
  },
  twitter: { card: "summary", title: titulo, description: descripcion },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL" className={`${inter.variable} ${grotesk.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full" suppressHydrationWarning>{children}</body>
    </html>
  );
}
