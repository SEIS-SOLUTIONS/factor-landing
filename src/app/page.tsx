import NodeLogo from "@/components/NodeLogo";
import Nav from "@/components/Nav";
import HowItWorks from "@/components/HowItWorks";
import AudienceCards from "@/components/AudienceCards";
import PreregistroForm from "@/components/PreregistroForm";
import { Comunidad, Confianza, Pie, Preguntas, Valoraciones } from "@/components/Secciones";
import { MARCA } from "@/config/marca";

const Divisor = () => <hr className="section-divider mx-12" />;

export default function Home() {
  return (
    <main className="mesh-bg min-h-screen w-full overflow-x-hidden">
      <Nav />

      <section
        id="inicio"
        className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-28 pb-20 text-center overflow-hidden"
      >
        <div aria-hidden className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
        <div aria-hidden className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px]" style={{ background: "var(--teal)" }} />

        <div className="animate-fade-up delay-100 mb-8 animate-float"><NodeLogo /></div>

        <div className="animate-fade-up delay-200 mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass text-white/70">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse-node" style={{ background: "var(--teal)" }} />
            Preregistro abierto
          </span>
        </div>

        <h1 className="animate-fade-up delay-300 text-white max-w-4xl mb-6" style={{ fontWeight: 800, fontSize: "clamp(2.4rem, 7vw, 5rem)", letterSpacing: "-0.04em", lineHeight: 1.05 }}>
          Tus facturas, varias ofertas.
          <br />
          <span className="shimmer-teal">Tú eliges con quién conversar.</span>
        </h1>

        <p className="animate-fade-up delay-400 max-w-xl mx-auto mb-10" style={{ color: "var(--ink-muted)", fontSize: "clamp(1rem, 2vw, 1.15rem)", lineHeight: 1.7 }}>
          {MARCA.nombre} conecta a empresas que facturan con financieras y ejecutivas de factoring. Publicas tus
          facturas, recibes ofertas y eliges con quién avanzar.
        </p>

        <div className="animate-fade-up delay-500 flex flex-col sm:flex-row items-center gap-4">
          <a href="#preregistro-empresa" className="btn-teal px-8 py-4 rounded-full text-sm font-bold tracking-wide inline-block">
            Tengo facturas
          </a>
          <a href="#preregistro-ejecutiva" className="btn-ghost px-8 py-4 rounded-full text-sm inline-block">
            Soy financiera o ejecutiva →
          </a>
        </div>

        <p className="animate-fade-up delay-700 mt-6 text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
          Estamos preparando la apertura: quienes se preregistran entran primero.
        </p>
      </section>

      <Divisor />
      <HowItWorks />
      <Divisor />
      <Valoraciones />
      <Divisor />
      <AudienceCards />
      <Divisor />
      <Confianza />
      <Comunidad />
      <Divisor />
      <Preguntas />
      <Divisor />

      <section id="preregistro" className="section-container py-28 scroll-mt-20">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--teal)" }}>
            Preregistro
          </p>
          <h2 className="text-white mb-4" style={{ fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.25rem)", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            Sé de los primeros
            <br />
            <span style={{ color: "var(--teal)" }}>en {MARCA.nombre}.</span>
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: "var(--ink-muted)", lineHeight: 1.75, fontSize: "1.05rem" }}>
            Déjanos tus datos y te contaremos las novedades antes de abrir al público.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <PreregistroForm />
        </div>
      </section>

      <Pie />
    </main>
  );
}
