import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import AbstractVisual from "../components/AbstractVisual";
import Reveal from "../components/Reveal";

export const metadata = {
  title: "Methodology — OC-Intelligence",
  description:
    "The five-phase OC-Intelligence methodology — discovery, architecture, engineering, validation, stewardship.",
};

const phases = [
  {
    n: "01",
    icon: "search",
    title: "Discovery & Diagnosis",
    body:
      "We embed with your domain experts to map the latent intelligence inside your operations. No assumptions; only instrumented evidence.",
    artefacts: ["Stakeholder interviews", "Operational telemetry", "Constraint mapping"],
  },
  {
    n: "02",
    icon: "architecture",
    title: "Architecture & Synthesis",
    body:
      "Our principal engineers translate discovery into a system blueprint — calm in the diagram, ruthless about latency, modular in every seam.",
    artefacts: ["System diagrams", "Latency budgets", "Interface contracts"],
  },
  {
    n: "03",
    icon: "build_circle",
    title: "Engineering & Composition",
    body:
      "We compose the system in vertical slices. Every slice ships behind a flag, instrumented from line one. No hand-offs to junior teams.",
    artefacts: ["Vertical-slice releases", "Observability harness", "Tight feedback loop"],
  },
  {
    n: "04",
    icon: "verified",
    title: "Validation & Hardening",
    body:
      "Adversarial review, red-team probes, model drift bench. We close the loop on what users do, not what dashboards say.",
    artefacts: ["Red-team report", "Drift benchmark", "Cognitive-load audit"],
  },
  {
    n: "05",
    icon: "all_inclusive",
    title: "Stewardship & Evolution",
    body:
      "We stay. Continuous tuning, ethical review, and quarterly horizon resets — your intelligence layer compounds rather than decays.",
    artefacts: ["Quarterly review", "Ethics charter sync", "Roadmap evolution"],
  },
];

const principles = [
  {
    icon: "psychology",
    title: "Cognitive Load is Cost",
    body:
      "Every needless interaction with the system is a tax on your operators. We measure and reduce it as a first-class engineering metric.",
  },
  {
    icon: "speed",
    title: "Latency is a Feature",
    body:
      "Sub-second response is non-negotiable. We architect for the 99th percentile from day one, not after a postmortem.",
  },
  {
    icon: "shield",
    title: "Security is Structural",
    body:
      "Zero-trust isn't a checklist — it is the substrate. Every node, model and message is authenticated and accountable.",
  },
  {
    icon: "balance",
    title: "Ethics is Engineering",
    body:
      "We instrument fairness, drift and societal impact the same way we instrument throughput. What is not measured is not respected.",
  },
];

export default function MethodologyPage() {
  return (
    <>
      <Nav />
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-8 pt-20 pb-20">
          <div className="absolute -top-12 right-0 w-96 h-96 ethereal-orb-primary rounded-full -z-10" />
          <div className="absolute bottom-0 -left-20 w-80 h-80 ethereal-orb-secondary rounded-full -z-10" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                Our Methodology
              </span>
              <h1 className="font-display text-5xl font-bold tracking-tight text-on-background mb-6 leading-[1.1]">
                Five phases. One{" "}
                <span className="text-gradient">disciplined arc</span> from
                signal to system.
              </h1>
              <p className="text-lg text-on-surface-variant mb-10 max-w-xl">
                We do not subcontract thinking. From the first stakeholder
                interview to the tenth quarterly review, the same senior
                engineers carry the work — because methodology without
                continuity is theatre.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="active:scale-95 transition-transform silk-gradient text-white px-8 py-4 rounded-xl font-display font-bold text-base shadow-xl shadow-indigo-500/25 inline-block"
                >
                  Engage Our Team
                </Link>
                <Link
                  href="/roadmap"
                  className="active:scale-95 transition-transform glass-card text-on-background px-8 py-4 rounded-xl font-display font-bold text-base light-leak-border inline-block"
                >
                  View Roadmap
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative glass-card light-leak-border rounded-3xl p-4 aspect-square overflow-hidden">
                <AbstractVisual className="w-full h-full rounded-2xl" variant="lab" />
              </div>
            </div>
          </div>
        </section>

        {/* Phases */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="text-center mb-20 max-w-2xl mx-auto">
            <span className="font-display text-xs font-semibold text-secondary mb-4 inline-block tracking-[0.2em] uppercase">
              The Five Phases
            </span>
            <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
              A method you can audit at every step
            </h2>
            <p className="text-lg text-on-surface-variant">
              Each phase produces named artefacts, owned by named engineers.
              Nothing is implicit; nothing is heroic.
            </p>
          </Reveal>

          <Reveal stagger className="space-y-6">
            {phases.map((phase, i) => (
              <div
                key={phase.n}
                className="glass-card light-leak-border rounded-xl p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-2">
                  <p className="font-display text-5xl font-bold text-gradient">
                    {phase.n}
                  </p>
                </div>
                <div className="md:col-span-7">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl silk-gradient flex items-center justify-center text-white shadow-lg">
                      <Icon name={phase.icon} />
                    </div>
                    <h3 className="font-display text-2xl font-semibold">
                      {phase.title}
                    </h3>
                  </div>
                  <p className="text-base text-on-surface-variant max-w-2xl">
                    {phase.body}
                  </p>
                </div>
                <div className="md:col-span-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-4">
                    Artefacts
                  </p>
                  <ul className="space-y-2">
                    {phase.artefacts.map((a) => (
                      <li
                        key={a}
                        className="flex items-center gap-2 text-sm text-on-surface-variant"
                      >
                        <Icon
                          name="check_circle"
                          className="text-primary text-base"
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                {i < phases.length - 1 && (
                  <div className="md:col-span-12 -mb-2 -mt-2 flex justify-center">
                    <span className="w-px h-8 bg-gradient-to-b from-primary/40 to-transparent" />
                  </div>
                )}
              </div>
            ))}
          </Reveal>
        </section>

        {/* Principles */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="text-center mb-20 max-w-2xl mx-auto">
            <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
              First Principles
            </span>
            <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
              The non-negotiables behind every commit
            </h2>
          </Reveal>
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((p) => (
              <div
                key={p.title}
                className="glass-card light-leak-border rounded-xl p-10 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <Icon name={p.icon} />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-4">
                  {p.title}
                </h3>
                <p className="text-base text-on-surface-variant">{p.body}</p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Quality bar */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="relative glass-card light-leak-border rounded-3xl p-20 overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-fixed/30 to-transparent pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-5xl font-bold text-gradient">15+ yrs</p>
                <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mt-2">
                  Avg. engineering tenure
                </p>
              </div>
              <div>
                <p className="font-display text-5xl font-bold text-gradient">4 hrs</p>
                <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mt-2">
                  Inquiry-to-response SLA
                </p>
              </div>
              <div>
                <p className="font-display text-5xl font-bold text-gradient">0</p>
                <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mt-2">
                  Junior hand-offs, ever
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-8 my-20">
          <Reveal className="silk-gradient rounded-3xl p-20 text-white text-center relative overflow-hidden shadow-2xl shadow-indigo-500/30">
            <h2 className="font-display text-5xl font-bold tracking-tight mb-6">
              Walk the method with us.
            </h2>
            <p className="text-lg mb-10 max-w-2xl mx-auto opacity-90">
              Most engagements begin with a 90-minute strategic audit. By the
              end of it you will know whether the method fits your operation —
              and we will know whether the operation fits the method.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-primary px-10 py-6 rounded-xl font-display font-bold text-lg active:scale-95 transition-transform shadow-xl"
            >
              Book a Strategic Audit
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
