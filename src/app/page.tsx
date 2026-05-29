import NodeLogo from "@/components/NodeLogo";
import HowItWorks from "@/components/HowItWorks";
import AudienceCards from "@/components/AudienceCards";
import MarketSection from "@/components/MarketSection";
import WaitlistSection from "@/components/WaitlistSection";
import Nav from "@/components/Nav";

const stats = [
  { value: "$8.2B", label: "Mercado factoring Chile (2025)" },
  { value: "87d",   label: "Promedio de espera para cobrar" },
  { value: "34%",   label: "PYMEs con problemas de flujo" },
  { value: "2x",    label: "Crecimiento anual del mercado" },
];

export default function Home() {
  return (
    <main className="mesh-bg min-h-screen w-full overflow-x-hidden">
      <Nav />

      <section
        id="hero"
        className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-28 pb-20 text-center overflow-hidden"
      >
        <div aria-hidden className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
        <div aria-hidden className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px]" style={{ background: "var(--teal)" }} />

        <div className="animate-fade-up delay-100 mb-10 animate-float"><NodeLogo /></div>

        <div className="animate-fade-up delay-200 mb-5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass text-white/70">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse-node" style={{ background: "var(--teal)" }} />
            Red Financiera Chilena
          </span>
        </div>

        <h1 className="animate-fade-up delay-300 text-white leading-[1.0] tracking-[-0.04em] mb-6" style={{ fontWeight: 800, fontSize: "clamp(3rem, 9vw, 7.5rem)" }}>
          Factor
        </h1>

        <p className="animate-fade-up delay-400 shimmer-teal mb-3" style={{ fontWeight: 300, fontSize: "clamp(1.1rem, 3vw, 1.6rem)", letterSpacing: "0.25em", textTransform: "uppercase" }}>
          Financial Connection
        </p>

        <p className="animate-fade-up delay-500 max-w-lg mx-auto mb-12" style={{ color: "var(--ink-muted)", fontSize: "clamp(0.95rem, 2vw, 1.1rem)", lineHeight: 1.7 }}>
          Conectamos empresas con liquidez inmediata a ejecutivos listos para desplegar capital. Factoring reimaginado como una red de negocios.
        </p>

        <div className="animate-fade-up delay-700 flex flex-col sm:flex-row items-center gap-4">
          <a href="#waitlist" className="btn-teal px-8 py-4 rounded-full text-sm font-bold tracking-wide inline-block">Tengo facturas — Quiero liquidez</a>
          <a href="#waitlist" className="btn-ghost px-8 py-4 rounded-full text-sm inline-block">Quiero desplegar capital →</a>
        </div>

        <div className="animate-fade-in delay-900 absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs tracking-widest uppercase text-white">Descubre mas</span>
          <div className="w-px h-10 animate-pulse" style={{ background: "linear-gradient(to bottom, var(--teal), transparent)" }} />
        </div>
      </section>

      <hr className="section-divider mx-12" />

      <section id="problem" className="section-container py-28">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-up">
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--teal)" }}>El problema</p>
            <h2 className="text-white leading-tight mb-6" style={{ fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.03em" }}>
              El capital existe.<br />La conexion, no.
            </h2>
            <p style={{ color: "var(--ink-muted)", lineHeight: 1.75, fontSize: "1.05rem" }}>
              En Chile, miles de empresas esperan 60 a 120 dias para cobrar facturas ya emitidas. Al mismo tiempo, ejecutivos e inversionistas buscan activos de corto plazo con retornos atractivos. El problema no es falta de dinero, es falta de red.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-6">
                <div className="stat-number mb-2" style={{ color: "var(--teal)" }}>{stat.value}</div>
                <p className="text-xs leading-snug" style={{ color: "var(--ink-muted)" }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider mx-12" />
      <HowItWorks />
      <hr className="section-divider mx-12" />
      <AudienceCards />
      <hr className="section-divider mx-12" />
      <MarketSection />
      <hr className="section-divider mx-12" />
      <WaitlistSection />

      <footer className="border-t px-6 py-10 text-center" style={{ borderColor: "rgba(255,255,255,0.06)", color: "var(--ink-muted)", fontSize: "0.8rem" }}>
        <p className="mb-2"><span style={{ color: "var(--teal)", fontWeight: 700 }}>Factor</span> Financial Connection  Santiago, Chile</p>
        <p>2026 Factor SEIS SpA  Todos los derechos reservados</p>
      </footer>
    </main>
  );
}
