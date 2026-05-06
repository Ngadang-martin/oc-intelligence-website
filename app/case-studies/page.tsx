import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import AbstractVisual from "../components/AbstractVisual";
import Reveal from "../components/Reveal";

export const metadata = {
  title: "Case Studies — OC-Intelligence",
  description:
    "Quantifiable impact through ethereal precision: FinTech, aerospace, logistics and healthcare engagements.",
};

const stats = [
  { value: "$2.4B+", label: "Asset Optimization" },
  { value: "42%", label: "Avg Efficiency Gain" },
  { value: "150+", label: "Global Enterprises" },
  { value: "8k", label: "Visual Node Precision" },
];

export default function CaseStudiesPage() {
  return (
    <>
      <Nav active="/case-studies" />
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-8 pt-20 pb-10 overflow-hidden">
          <div className="absolute top-0 -left-20 w-96 h-96 ethereal-orb-primary rounded-full -z-10" />
          <div className="absolute bottom-0 -right-20 w-96 h-96 ethereal-orb-secondary rounded-full -z-10" />
          <div className="text-center mb-20">
            <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
              Excellence in Action
            </span>
            <h1 className="font-display text-5xl font-bold tracking-tight text-on-background leading-[1.1] max-w-3xl mx-auto mb-6">
              Quantifiable Impact via Ethereal Precision.
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
              Discover how OC-Intelligence harmonizes sophisticated data science
              with premium strategic execution to redefine industry standards
              across the globe.
            </p>
          </div>
          <Reveal stagger className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass-card light-leak-border rounded-xl p-6 text-center"
              >
                <p className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-gradient">{s.value}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mt-2">
                  {s.label}
                </p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Bento */}
        <section className="max-w-7xl mx-auto px-8 pb-20">
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Featured */}
            <div className="md:col-span-8 glass-card light-leak-border rounded-xl min-h-[500px] flex flex-col justify-end relative overflow-hidden p-10">
              <div className="absolute inset-0">
                <AbstractVisual className="w-full h-full" variant="finance" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent" />
              </div>
              <div className="relative z-10">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wide">
                    FinTech
                  </span>
                  <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-semibold uppercase tracking-wide">
                    AI Optimization
                  </span>
                </div>
                <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight mb-4 max-w-2xl">
                  Neural Asset Management for Global Liquidity Clusters
                </h2>
                <p className="text-base text-on-surface-variant max-w-2xl mb-6">
                  Implementation of an autonomous intelligence layer that
                  synchronized cross-continental asset distributions in
                  real-time, resulting in a 14% reduction in idle capital.
                </p>
                <div className="flex items-center gap-6 flex-wrap">
                  <div>
                    <p className="font-display text-2xl font-semibold text-primary">14.2%</p>
                    <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mt-1">
                      Capital Efficiency
                    </p>
                  </div>
                  <div className="w-px h-10 bg-outline-variant" />
                  <div>
                    <p className="font-display text-2xl font-semibold text-primary">2.4ms</p>
                    <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mt-1">
                      Execution Latency
                    </p>
                  </div>
                  <Link
                    href="/case-studies/neural-asset-management"
                    className="ml-auto group flex items-center gap-2 text-primary font-display font-semibold"
                  >
                    Explore Methodology
                    <Icon
                      name="arrow_forward"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <Link
              href="/case-studies/predictive-maintenance-nodes"
              className="md:col-span-4 glass-card light-leak-border rounded-xl overflow-hidden flex flex-col group"
            >
              <div className="h-48 relative overflow-hidden">
                <AbstractVisual
                  className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                  variant="factory"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wide text-secondary mb-2">
                  Aerospace
                </span>
                <h3 className="font-display text-2xl font-semibold mb-4">
                  Predictive Maintenance Nodes
                </h3>
                <p className="text-base text-on-surface-variant mb-4">
                  Reducing grounding time by 22% through distributed sensor
                  intelligence and shallow-depth predictive modeling.
                </p>
                <div className="mt-auto pt-4 border-t border-outline-variant/40 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-semibold text-primary">22%</span>
                  <span className="text-sm text-on-surface-variant">
                    uptime increase
                  </span>
                </div>
              </div>
            </Link>

            {/* Card 2 */}
            <Link
              href="/case-studies/ethereal-supply-chain-mapping"
              className="md:col-span-4 glass-card light-leak-border rounded-xl overflow-hidden group flex flex-col"
            >
              <div className="aspect-video relative overflow-hidden">
                <AbstractVisual
                  className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                  variant="logistics"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
                  Logistics
                </span>
                <h3 className="font-display text-2xl font-semibold mb-4">
                  Ethereal Supply Chain Mapping
                </h3>
                <p className="text-base text-on-surface-variant mb-4">
                  Visualizing 400,000+ daily moving parts through a unified
                  digital twin interface.
                </p>
                <span className="mt-auto group/link flex items-center gap-2 text-primary font-display font-semibold w-fit">
                  View Project
                  <Icon
                    name="trending_flat"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>

            {/* Card 3 */}
            <Link
              href="/case-studies/biometric-intelligence-hub"
              className="md:col-span-4 glass-card light-leak-border rounded-xl overflow-hidden group flex flex-col"
            >
              <div className="aspect-video relative overflow-hidden">
                <AbstractVisual
                  className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                  variant="healthcare"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
                  Healthcare
                </span>
                <h3 className="font-display text-2xl font-semibold mb-4">
                  Biometric Intelligence Hub
                </h3>
                <p className="text-base text-on-surface-variant mb-4">
                  Securing and analyzing patient data flows with zero-latency
                  encryption and 99.9% accuracy.
                </p>
                <span className="mt-auto flex items-center gap-2 text-primary font-display font-semibold w-fit">
                  View Project
                  <Icon
                    name="trending_flat"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>

            {/* CTA tile */}
            <div className="md:col-span-4 silk-gradient text-white rounded-xl p-10 flex flex-col justify-between min-h-[280px]">
              <div>
                <h3 className="font-display text-2xl font-semibold mb-4">
                  Ready to Scale Your Intelligence?
                </h3>
                <p className="text-base opacity-90">
                  Join the elite organizations transforming their operational
                  DNA with OC-Intelligence.
                </p>
              </div>
              <Link
                href="/contact"
                className="block w-full text-center bg-white text-primary px-6 py-3 rounded-md font-display font-bold mt-6 hover:shadow-xl transition-shadow"
              >
                Start Your Project
              </Link>
            </div>
          </Reveal>
        </section>

        {/* Testimonial */}
        <section className="py-20 bg-white/30 border-y border-outline-variant/30">
          <Reveal className="max-w-4xl mx-auto px-8 text-center">
            <Icon
              name="format_quote"
              fill
              className="text-primary mb-6"
              style={{ fontSize: "48px" }}
            />
            <blockquote className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-6 leading-tight">
              &ldquo;The level of precision and clarity OC-Intelligence brought to
              our data infrastructure was nothing short of transformative. They
              don&apos;t just build systems; they craft intelligence.&rdquo;
            </blockquote>
            <p className="font-display font-bold text-on-background">
              Dr. Elena Sterling
            </p>
            <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mt-1">
              Chief Strategy Officer, Aurelius Global
            </p>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
