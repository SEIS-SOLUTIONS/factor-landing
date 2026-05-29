"use client";
import { useState, useEffect } from "react";
import NodeLogo from "./NodeLogo";

const links = [
  { label: "El Problema", href: "#problem" },
  { label: "Cómo Funciona", href: "#how" },
  { label: "Empresas", href: "#audience" },
  { label: "Mercado", href: "#market" },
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
        background: scrolled
          ? "rgba(13, 22, 85, 0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.07)"
          : "1px solid transparent",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between py-4">
        {/* Wordmark */}
        <a href="#hero" className="flex items-center gap-3 group">
          <NodeLogo size={40} />
          <span
            className="text-white font-extrabold tracking-tight"
            style={{ fontSize: "1.15rem", letterSpacing: "-0.02em" }}
          >
            Factor
          </span>
        </a>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.55)", fontWeight: 500 }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#fff")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.55)")
              }
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#waitlist"
          className="btn-teal px-5 py-2.5 rounded-full text-xs font-bold tracking-wide inline-block"
        >
          Únete a la lista
        </a>
      </div>
    </header>
  );
}
