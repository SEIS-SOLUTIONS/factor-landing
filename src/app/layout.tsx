import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MARCA } from "@/config/marca";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "800"],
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
    <html lang="es-CL" className={`${plusJakarta.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full" suppressHydrationWarning>{children}</body>
    </html>
  );
}
