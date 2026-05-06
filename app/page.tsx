import Link from "next/link";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Icon from "./components/Icon";
import AbstractVisual from "./components/AbstractVisual";
import Reveal from "./components/Reveal";

export default function Home() {
  return (
    <>
      <Nav active="/" />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative min-h-[700px] flex items-center overflow-hidden pt-20 pb-20">
          <div className="absolute top-1/4 -left-20 w-96 h-96 ethereal-orb-primary rounded-full" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 ethereal-orb-secondary rounded-full" />
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 w-full">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                Ethereal Precision
              </span>
              <h1 className="font-display text-5xl font-bold tracking-tight text-on-background mb-6 max-w-2xl leading-[1.1]">
                Transforming Real-World Problems into{" "}
                <span className="text-gradient">Intelligent Solutions</span>
              </h1>
              <p className="text-lg text-on-surface-variant mb-10 max-w-xl">
                We orchestrate high-fidelity AI and IoT systems that synchronize
                with your business goals, delivering calm, cognitively-rich
                digital environments for the modern enterprise.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="active:scale-95 transition-transform silk-gradient text-white px-8 py-4 rounded-xl font-display font-bold text-base shadow-xl shadow-indigo-500/25 inline-block"
                >
                  Book a Consultation
                </Link>
                <Link
                  href="/case-studies"
                  className="active:scale-95 transition-transform glass-card text-on-background px-8 py-4 rounded-xl font-display font-bold text-base light-leak-border inline-block"
                >
                  Explore Our Work
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="relative w-full aspect-square glass-card rounded-xl light-leak-border overflow-hidden flex items-center justify-center p-4">
                <AbstractVisual className="w-full h-full rounded-lg" />
                <div className="absolute top-12 left-8 glass-card p-4 rounded-lg flex items-center gap-4 light-leak-border float-bob">
                  <Icon name="auto_awesome" className="text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-on-surface">
                    Predictive Analysis
                  </span>
                </div>
                <div className="absolute bottom-16 right-8 glass-card p-4 rounded-lg flex items-center gap-4 light-leak-border float-bob bob-delay">
                  <Icon name="sensors" className="text-secondary" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-on-surface">
                    Edge Intelligence
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="max-w-7xl mx-auto px-8 mb-20">
          <Reveal stagger className="flex flex-wrap justify-between items-center gap-6 opacity-40 grayscale hover:grayscale-0 hover:opacity-70 transition-all duration-700">
            {["FORBES", "TECHCRUNCH", "WIRED", "THE VERGE", "ENGADGET"].map((name) => (
              <span
                key={name}
                className="font-display text-2xl font-extrabold text-on-surface/50 italic px-4"
              >
                {name}
              </span>
            ))}
          </Reveal>
        </section>

        {/* Services / Bento */}
        <section className="max-w-7xl mx-auto px-8 mb-20">
          <Reveal className="text-center mb-20">
            <span className="font-display text-xs font-semibold text-secondary mb-2 inline-block tracking-[0.2em] uppercase">
              Our Expertise
            </span>
            <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background">
              Cognitive Core Services
            </h2>
          </Reveal>
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* AI Development */}
            <div className="md:col-span-8 glass-card p-10 rounded-xl light-leak-border relative overflow-hidden group min-h-[340px]">
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-md silk-gradient flex items-center justify-center text-white mb-6 shadow-lg">
                    <Icon name="psychology" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold mb-4">AI Development</h3>
                  <p className="text-base text-on-surface-variant max-w-md">
                    Custom machine learning models tailored to decode complex
                    market behaviors and internal operational friction.
                  </p>
                </div>
                <div className="mt-10">
                  <ul className="grid grid-cols-2 gap-4 text-sm text-on-surface-variant">
                    {["NLP Processing", "Neural Networks", "Computer Vision", "Predictive Analytics"].map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Icon name="check_circle" className="text-primary text-base" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="absolute top-0 right-0 h-full w-1/3 opacity-30 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none">
                <AbstractVisual className="w-full h-full" variant="datacenter" />
              </div>
            </div>

            {/* Software Engineering */}
            <div className="md:col-span-4 glass-card p-10 rounded-xl light-leak-border group">
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Icon name="code" />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-4">Software Engineering</h3>
              <p className="text-sm text-on-surface-variant">
                High-performance digital architectures that prioritize scalability
                and user cognitive ease.
              </p>
              <div className="mt-10 pt-6 border-t border-white/40">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary cursor-pointer hover:underline">
                  View Architecture →
                </span>
              </div>
            </div>

            {/* IoT */}
            <div className="md:col-span-4 glass-card p-10 rounded-xl light-leak-border group">
              <div className="w-12 h-12 rounded-md bg-tertiary/10 flex items-center justify-center text-tertiary mb-6">
                <Icon name="hub" />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-4">IoT Ecosystems</h3>
              <p className="text-sm text-on-surface-variant">
                Interconnected hardware and software layers that sense and react
                to physical environments in real-time.
              </p>
              <div className="mt-10 pt-6 border-t border-white/40">
                <span className="text-xs font-semibold uppercase tracking-wide text-tertiary cursor-pointer hover:underline">
                  Explore Edge →
                </span>
              </div>
            </div>

            {/* Strategic About Section */}
            <div className="md:col-span-8 glass-card rounded-xl light-leak-border relative overflow-hidden flex flex-col md:flex-row min-h-[260px]">
              <div className="md:w-1/2 p-10 flex flex-col justify-center">
                <span className="text-xs font-semibold uppercase tracking-wide text-on-surface/40 mb-4">
                  Our Mission
                </span>
                <h3 className="font-display text-2xl font-semibold mb-4">Precision in Every Byte</h3>
                <p className="text-base text-on-surface-variant">
                  We believe that technology should be an invisible catalyst for
                  growth, not a source of complexity.
                </p>
              </div>
              <div className="md:w-1/2 min-h-[260px] relative">
                <AbstractVisual className="w-full h-full absolute inset-0" variant="studio" />
              </div>
            </div>
          </Reveal>
        </section>

        {/* Testimonials */}
        <section className="bg-surface-container-low py-20">
          <div className="max-w-7xl mx-auto px-8">
            <Reveal className="flex flex-col items-center text-center mb-10">
              <span className="font-display text-xs font-semibold text-primary mb-2 uppercase tracking-[0.2em]">
                Client Voices
              </span>
              <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background">
                Trusted by Visionaries
              </h2>
            </Reveal>
            <Reveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  quote:
                    "OC-Intelligence didn't just build a tool; they redefined how we interpret our manufacturing data. The clarity they brought to our operations is unparalleled.",
                  name: "Helena Vance",
                  role: "CTO, NexaCorp",
                },
                {
                  quote:
                    "The IoT ecosystem they implemented across our logistics fleet has reduced downtime by 24% in the first quarter alone. Incredible engineering.",
                  name: "Marcus Thorne",
                  role: "Director of Logistics, Aeris Global",
                },
                {
                  quote:
                    "Working with OC-Intelligence is like stepping into the future. Their minimalist approach to UI makes high-end data feel accessible.",
                  name: "Sarah Chen",
                  role: "Founder, LumiData",
                },
              ].map((t) => (
                <div key={t.name} className="p-6 rounded-md glass-card light-leak-border">
                  <div className="flex text-primary mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Icon key={i} name="star" fill />
                    ))}
                  </div>
                  <p className="text-base italic text-on-surface mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full silk-gradient" />
                    <div>
                      <p className="text-sm font-bold">{t.name}</p>
                      <p className="text-[12px] text-on-surface-variant">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-8 my-20">
          <Reveal className="silk-gradient rounded-xl p-20 text-white text-center relative overflow-hidden shadow-2xl shadow-indigo-500/30">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22><circle cx=%2230%22 cy=%2230%22 r=%221%22 fill=%22white%22 opacity=%220.3%22/></svg>')] opacity-20" />
            <div className="relative z-10">
              <h2 className="font-display text-5xl font-bold tracking-tight mb-6">
                Ready to Architect Your Intelligence?
              </h2>
              <p className="text-lg mb-10 max-w-2xl mx-auto opacity-90">
                Join the elite enterprises transforming their operational
                hurdles into streamlined, data-driven successes.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-white text-primary px-10 py-6 rounded-md font-display font-bold text-lg active:scale-95 transition-transform shadow-xl"
              >
                Schedule a Strategic Consultation
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
