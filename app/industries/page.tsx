import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import AbstractVisual from "../components/AbstractVisual";
import Reveal from "../components/Reveal";

export const metadata = {
  title: "Industries — OC-Intelligence",
  description:
    "Healthcare, finance, logistics, government, education, energy, manufacturing, smart cities — intelligence at planetary scale.",
};

export default function IndustriesPage() {
  return (
    <>
      <Nav active="/industries" />
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-8 text-center pt-24 pb-20">
          <div className="absolute top-0 right-0 w-96 h-96 ethereal-orb-primary rounded-full -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 ethereal-orb-secondary rounded-full -z-10" />
          <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
            Global Intelligence Network
          </span>
          <h1 className="font-display text-5xl font-bold tracking-tight text-on-background mb-6 leading-[1.1] max-w-3xl mx-auto">
            Architecting Intelligence for a{" "}
            <span className="text-gradient">Smarter Global Ecosystem</span>
          </h1>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            We deploy ethereal precision across critical infrastructure,
            transforming legacy data into visionary insights for the world&apos;s
            most vital sectors.
          </p>
        </section>

        {/* Bento */}
        <section className="max-w-7xl mx-auto px-8 pb-20">
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Healthcare */}
            <div className="md:col-span-8 glass-card light-leak-border rounded-xl p-10 flex flex-col md:flex-row gap-6 overflow-hidden">
              <div className="md:w-1/2 flex flex-col justify-center">
                <Icon name="medical_services" className="text-primary text-4xl mb-4" />
                <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight mb-4">Healthcare</h2>
                <p className="text-base text-on-surface-variant mb-4">
                  Synchronizing patient records with predictive diagnostics. Our
                  nodes analyze biometric streams in real-time, enabling
                  preventative care at a global scale.
                </p>
                <ul className="space-y-2 text-sm">
                  {["Predictive Diagnostics", "Bio-Data Encryption"].map((row) => (
                    <li key={row} className="flex items-center gap-2">
                      <Icon name="check_circle" className="text-primary text-base" />
                      {row}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:w-1/2 rounded-lg overflow-hidden min-h-[260px] relative group">
                <AbstractVisual
                  className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                  variant="healthcare"
                />
              </div>
            </div>

            {/* Finance */}
            <div className="md:col-span-4 glass-card light-leak-border rounded-xl p-10 flex flex-col justify-between">
              <div>
                <Icon name="account_balance" className="text-secondary text-4xl mb-4" />
                <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight mb-4">Finance</h2>
                <p className="text-base text-on-surface-variant mb-4">
                  Quantum-ready security layers protecting high-frequency
                  transactions and algorithmic wealth management.
                </p>
              </div>
              <div className="h-40 rounded-lg overflow-hidden mt-4">
                <AbstractVisual className="w-full h-full" variant="finance" />
              </div>
            </div>

            {/* Logistics */}
            <div className="md:col-span-4 glass-card light-leak-border rounded-xl p-10 flex flex-col justify-between">
              <div>
                <Icon name="local_shipping" className="text-primary text-4xl mb-4" />
                <h3 className="font-display text-2xl font-semibold mb-4">Logistics</h3>
                <p className="text-base text-on-surface-variant mb-4">
                  Autonomous routing engines optimizing global supply chains
                  through silk-smooth data integration and predictive delay
                  mitigation.
                </p>
              </div>
              <div className="h-32 bg-surface-container-low rounded-lg flex items-center justify-center mt-4">
                <Icon name="route" className="text-outline" style={{ fontSize: "48px" }} />
              </div>
            </div>

            {/* Government */}
            <div className="md:col-span-4 bg-primary/5 border border-primary/20 rounded-xl p-10 flex flex-col justify-between">
              <div>
                <Icon name="assured_workload" className="text-primary text-4xl mb-4" />
                <h3 className="font-display text-2xl font-semibold mb-4">Government</h3>
                <p className="text-base text-on-surface-variant">
                  Sovereign-grade intelligence for public safety and digital
                  identity governance, ensuring transparency and resilient civic
                  infrastructure.
                </p>
              </div>
              <div className="flex -space-x-4 mt-6">
                <div className="w-12 h-12 rounded-full glass-card light-leak-border" />
                <div className="w-12 h-12 rounded-full glass-card light-leak-border" />
                <div className="w-12 h-12 rounded-full glass-card light-leak-border" />
              </div>
            </div>

            {/* Education */}
            <div className="md:col-span-4 glass-card light-leak-border rounded-xl p-10">
              <Icon name="school" className="text-secondary text-4xl mb-4" />
              <h3 className="font-display text-2xl font-semibold mb-4">Education</h3>
              <p className="text-base text-on-surface-variant">
                Adaptive learning platforms that evolve with the student,
                leveraging cognitive intelligence to bridge global knowledge
                gaps.
              </p>
            </div>

            {/* Energy */}
            <div className="md:col-span-4 glass-card light-leak-border rounded-xl p-10 overflow-hidden relative">
              <Icon name="bolt" className="text-primary text-4xl mb-4" />
              <h3 className="font-display text-2xl font-semibold mb-4">Energy</h3>
              <p className="text-base text-on-surface-variant relative z-10">
                Smart grid optimization for renewable integration, reducing
                carbon overhead through algorithmic load balancing.
              </p>
              <Icon
                name="electric_bolt"
                className="absolute bottom-0 right-0 text-primary opacity-10 pointer-events-none"
                style={{ fontSize: "120px" }}
              />
            </div>

            {/* Manufacturing */}
            <div className="md:col-span-8 glass-card light-leak-border rounded-xl p-10 flex flex-col md:flex-row gap-6">
              <div className="md:w-1/2 flex flex-col justify-center">
                <Icon name="precision_manufacturing" className="text-secondary text-4xl mb-4" />
                <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight mb-4">Manufacturing</h2>
                <p className="text-base text-on-surface-variant">
                  Realizing the vision of Industry 5.0 with human-centric
                  automation. Our systems predict machine failure before it
                  occurs, ensuring zero-downtime production environments.
                </p>
              </div>
              <div className="md:w-1/2 rounded-lg overflow-hidden min-h-[220px]">
                <AbstractVisual className="w-full h-full" variant="factory" />
              </div>
            </div>

            {/* Smart Cities */}
            <div className="md:col-span-12 glass-card light-leak-border rounded-xl p-10 flex flex-col md:flex-row gap-10 items-center">
              <div className="md:w-1/2">
                <Icon name="location_city" className="text-primary text-5xl mb-4" />
                <h2 className="font-display text-5xl font-bold tracking-tight mb-4">Smart Cities</h2>
                <p className="text-base text-on-surface-variant mb-6">
                  Harmonizing urban life through data nodes. We manage traffic
                  flow, waste cycles, and emergency response through a unified
                  intelligence layer that breathes with the city.
                </p>
                <button className="bg-on-background text-white px-6 py-3 rounded-md font-display font-semibold text-sm hover:bg-primary transition-colors">
                  View Urban Solutions
                </button>
              </div>
              <div className="md:w-1/2 grid grid-cols-2 gap-4 bg-white/40 rounded-xl p-6">
                <div>
                  <p className="font-display text-5xl font-bold tracking-tight text-primary">32%</p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mt-1">
                    Traffic Reduction
                  </p>
                </div>
                <div>
                  <p className="font-display text-5xl font-bold tracking-tight text-secondary">40%</p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mt-1">
                    Energy Efficiency
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="relative glass-card light-leak-border rounded-3xl p-20 text-center overflow-hidden">
            <div className="absolute inset-0 silk-gradient opacity-5 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="font-display text-5xl font-bold tracking-tight mb-6">Ready for the Next Era?</h2>
              <p className="text-lg text-on-surface-variant mb-10 max-w-2xl mx-auto">
                Partner with OC-Intelligence to redefine your industry standards
                through ethereal precision and digital intelligence.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  href="/contact"
                  className="bg-primary text-white px-8 py-4 rounded-full font-display font-semibold hover:shadow-xl hover:shadow-primary/30 transition-shadow"
                >
                  Inquire Now
                </Link>
                <Link
                  href="/services"
                  className="bg-transparent border border-outline px-8 py-4 rounded-full font-display font-semibold hover:bg-white/40 transition-colors"
                >
                  Technical Specs
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
