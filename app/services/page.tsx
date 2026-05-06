import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import AbstractVisual from "../components/AbstractVisual";
import Reveal from "../components/Reveal";

export const metadata = {
  title: "Services — OC-Intelligence",
  description:
    "AI development, software engineering, IoT, data science, cloud, enterprise, SaaS and AI automation.",
};

const checkRows = ["Distributed Systems", "Legacy Migration"];

export default function ServicesPage() {
  return (
    <>
      <Nav active="/services" />
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="max-w-3xl mx-auto px-8 text-center pt-20 pb-20">
          <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
            Capabilities
          </span>
          <h1 className="font-display text-5xl font-bold tracking-tight text-on-background mb-6 leading-[1.1]">
            Architecting the <span className="text-gradient">Intelligence</span>{" "}
            of Tomorrow.
          </h1>
          <p className="text-lg text-on-surface-variant">
            We merge ethereal design philosophy with hard-engineered precision
            to deliver high-fidelity digital ecosystems.
          </p>
        </section>

        {/* Bento */}
        <section className="max-w-7xl mx-auto px-8 pb-20">
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* AI Development */}
            <div className="md:col-span-8 frosted-glass light-leak-border rounded-xl p-10 overflow-hidden flex flex-col md:flex-row gap-6 group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
              <div className="md:w-1/2 flex flex-col justify-center">
                <div className="w-12 h-12 rounded-md silk-gradient flex items-center justify-center text-white mb-6">
                  <Icon name="psychology" fill />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-4">AI Development</h3>
                <p className="text-base text-on-surface-variant mb-4">
                  Custom LLMs, neural architectures, and cognitive computing
                  models designed to handle complex logic with human-like
                  nuance. We build the brains that power your enterprise.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Natural Language", "Neural Networks"].map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wide"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:w-1/2 relative rounded-lg overflow-hidden bg-surface-container-low min-h-[200px] flex items-center justify-center">
                <AbstractVisual className="w-full h-full" variant="circuit" />
                <Icon
                  name="model_training"
                  className="absolute text-on-surface/20"
                  style={{ fontSize: "96px" }}
                />
              </div>
            </div>

            {/* Software Engineering */}
            <div className="md:col-span-4 frosted-glass light-leak-border rounded-xl p-10 group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
              <div className="w-12 h-12 rounded-md bg-surface-container flex items-center justify-center text-primary mb-6">
                <Icon name="terminal" fill />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-4">Software Engineering</h3>
              <p className="text-base text-on-surface-variant mb-6">
                High-performance, scalable codebases engineered for zero-latency
                operations and resilient uptime.
              </p>
              <div className="space-y-2">
                {checkRows.map((row) => (
                  <div
                    key={row}
                    className="bg-white/40 rounded-lg px-3 py-2 flex items-center gap-2 text-sm"
                  >
                    <Icon name="check_circle" className="text-primary text-base" />
                    {row}
                  </div>
                ))}
              </div>
            </div>

            {/* Data Science */}
            <div className="md:col-span-4 frosted-glass light-leak-border rounded-xl p-10 group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
              <div className="w-12 h-12 rounded-md silk-gradient flex items-center justify-center text-white mb-6">
                <Icon name="insights" fill />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-4">Data Science</h3>
              <p className="text-base text-on-surface-variant mb-6">
                Transforming raw data into actionable intelligence through
                predictive modeling and deep statistical analysis.
              </p>
              <div className="h-24 bg-surface-container-low rounded-md flex items-end gap-1.5 p-2">
                {[40, 60, 50, 85, 70, 95].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h}%`,
                      background:
                        i % 2 === 0
                          ? "rgba(70, 72, 212, 0.6)"
                          : "rgba(129, 39, 207, 0.45)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* IoT Systems */}
            <div className="md:col-span-8 frosted-glass light-leak-border rounded-xl p-10 flex flex-col md:flex-row gap-6 group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
              <div className="md:w-1/2 relative rounded-lg overflow-hidden min-h-[220px]">
                <AbstractVisual className="w-full h-full" variant="datacenter" />
              </div>
              <div className="md:w-1/2 flex flex-col justify-center">
                <div className="w-12 h-12 rounded-md bg-surface-container flex items-center justify-center text-primary mb-6">
                  <Icon name="sensors" fill />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-4">IoT Systems</h3>
                <p className="text-base text-on-surface-variant mb-4">
                  Connecting the physical world to the digital ether. Secure,
                  low-power sensor networks and real-time hardware integration.
                </p>
                <ul className="space-y-2">
                  {[
                    "Smart Infrastructure",
                    "Edge Computing",
                    "Hardware Protocol Security",
                  ].map((row) => (
                    <li key={row} className="flex items-center gap-2 text-sm">
                      <span className="w-2.5 h-2.5 rounded-full silk-gradient" />
                      {row}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Cloud */}
            <div className="md:col-span-5 frosted-glass light-leak-border rounded-xl p-10 group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
              <div className="w-12 h-12 rounded-md bg-surface-container flex items-center justify-center text-primary mb-6">
                <Icon name="cloud" fill />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-4">Cloud &amp; Infrastructure</h3>
              <p className="text-base text-on-surface-variant mb-6">
                Next-generation cloud architecture leveraging multi-region
                availability and serverless optimization.
              </p>
              <div className="bg-white/40 rounded-lg p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-on-surface-variant">Uptime Reliability</span>
                  <span className="font-display font-bold">99.99%</span>
                </div>
                <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full silk-gradient" style={{ width: "99.99%" }} />
                </div>
              </div>
            </div>

            {/* Enterprise */}
            <div className="md:col-span-7 frosted-glass light-leak-border rounded-xl p-10 group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
              <div className="flex items-start gap-6 flex-col md:flex-row">
                <div className="flex-1">
                  <div className="w-12 h-12 rounded-md bg-surface-container flex items-center justify-center text-primary mb-6">
                    <Icon name="business" fill />
                  </div>
                  <h3 className="font-display text-2xl font-semibold mb-4">Enterprise Solutions</h3>
                  <p className="text-base text-on-surface-variant mb-4">
                    Holistic ecosystems that streamline operations across global
                    departments.
                  </p>
                </div>
                <div className="w-full md:w-32 h-32 bg-primary/5 rounded-lg flex items-center justify-center text-primary shrink-0">
                  <Icon name="hub" style={{ fontSize: "48px" }} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-white/40 rounded-lg p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mb-1">
                    Strategy
                  </p>
                  <p className="text-sm font-semibold">Digital Transformation</p>
                </div>
                <div className="bg-white/40 rounded-lg p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mb-1">
                    Compliance
                  </p>
                  <p className="text-sm font-semibold">Global Regulatory Standards</p>
                </div>
              </div>
            </div>

            {/* SaaS */}
            <div className="md:col-span-6 frosted-glass light-leak-border rounded-xl p-10 relative overflow-hidden group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-md silk-gradient flex items-center justify-center text-white">
                  <Icon name="apps" fill />
                </div>
                <h3 className="font-display text-2xl font-semibold">SaaS Development</h3>
              </div>
              <p className="text-base text-on-surface-variant mb-6">
                Building software as a service platforms with multi-tenant
                architecture and seamless subscription scaling.
              </p>
              <div className="flex flex-wrap gap-2">
                {["API First", "Microservices", "Zero-Downtime"].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wide flex items-center gap-1.5"
                  >
                    <Icon name="verified" className="text-base" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* AI Automation */}
            <div className="md:col-span-6 frosted-glass light-leak-border rounded-xl p-10 group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-md bg-surface-container flex items-center justify-center text-primary">
                  <Icon name="auto_mode" fill />
                </div>
                <h3 className="font-display text-2xl font-semibold">AI Automation</h3>
              </div>
              <p className="text-base text-on-surface-variant mb-6">
                Intelligent workflow orchestration that learns and adapts.
                Removing the friction from repetitive enterprise tasks.
              </p>
              <div className="space-y-2">
                <div className="bg-white/40 rounded-lg p-4 flex items-center gap-4">
                  <Icon name="smart_toy" className="text-primary" />
                  <span className="flex-1 text-sm font-semibold">Workflow Logic</span>
                  <span className="px-3 py-1 bg-primary text-white rounded-full text-xs font-semibold uppercase tracking-wide">
                    Optimized
                  </span>
                </div>
                <div className="bg-white/40 rounded-lg p-4 flex items-center gap-4 opacity-60">
                  <Icon name="sync_alt" className="text-on-surface-variant" />
                  <span className="flex-1 text-sm font-semibold">Legacy Bridge</span>
                  <span className="px-3 py-1 bg-outline text-white rounded-full text-xs font-semibold uppercase tracking-wide">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
