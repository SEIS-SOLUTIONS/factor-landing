"use client";
import { useState, useEffect } from "react";
import NodeLogo from "./NodeLogo";
import { MARCA } from "@/config/marca";

const links = [
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Empresas", href: "#empresas" },
  { label: "Financieras", href: "#financieras" },
  { label: "Confianza", href: "#confianza" },
  { label: "Preguntas", href: "#preguntas" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(13, 22, 85, 0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "1px solid transparent",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between py-4 gap-4">
        <a href="#inicio" className="flex items-center gap-3" aria-label={`${MARCA.nombre}, ir al inicio`}>
          <NodeLogo size={40} />
          <span className="text-white font-extrabold" style={{ fontSize: "1.15rem", letterSpacing: "-0.02em" }}>
            {MARCA.nombre}
          </span>
        </a>

        <nav aria-label="Secciones" className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/60 hover:text-white focus-visible:text-white transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#preregistro" className="btn-teal px-5 py-2.5 rounded-full text-xs font-bold tracking-wide inline-block whitespace-nowrap">
          Preregístrate
        </a>
      </div>
    </header>
  );
}
