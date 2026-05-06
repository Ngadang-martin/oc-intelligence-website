import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import AbstractVisual from "../components/AbstractVisual";
import Reveal from "../components/Reveal";

export const metadata = {
  title: "Roadmap — OC-Intelligence",
  description:
    "OC-Intelligence's engineering and research roadmap — from cognitive substrates to civic-grade infrastructure.",
};

type Status = "shipping" | "active" | "planned" | "horizon";

const statusStyle: Record<Status, { label: string; cls: string }> = {
  shipping: {
    label: "Shipping",
    cls: "bg-primary text-white",
  },
  active: {
    label: "In Build",
    cls: "bg-primary-fixed text-primary",
  },
  planned: {
    label: "Planned",
    cls: "bg-secondary/10 text-secondary",
  },
  horizon: {
    label: "Horizon",
    cls: "bg-on-background/10 text-on-background",
  },
};

const quarters: {
  q: string;
  caption: string;
  items: { title: string; body: string; status: Status; icon: string }[];
}[] = [
  {
    q: "Q2 2026",
    caption: "Now",
    items: [
      {
        title: "Cognitive Substrate v3",
        body:
          "General availability of our latency-budgeted reasoning runtime — sub-200ms p99 across enterprise tenants.",
        status: "shipping",
        icon: "memory",
      },
      {
        title: "Edge Intelligence Mesh",
        body:
          "Hardware-attested inference at the edge with deterministic fail-over and ambient telemetry.",
        status: "shipping",
        icon: "sensors",
      },
      {
        title: "Civic Ethics Charter v2",
        body:
          "Updated public charter codifying our societal-impact review process — open to stakeholder input.",
        status: "active",
        icon: "balance",
      },
    ],
  },
  {
    q: "Q3 2026",
    caption: "Next",
    items: [
      {
        title: "Liquid Knowledge Graphs",
        body:
          "Continuously-curated graph layer that lets analysts query operational state in natural language without dashboards.",
        status: "active",
        icon: "hub",
      },
      {
        title: "Drift Sentinel",
        body:
          "Always-on model-drift bench wired into the deployment pipeline — failures fail loudly, not quietly.",
        status: "active",
        icon: "monitor_heart",
      },
      {
        title: "Studio Mode",
        body:
          "Designer-grade authoring surface for line-of-business teams to compose intelligence without writing code.",
        status: "planned",
        icon: "palette",
      },
    ],
  },
  {
    q: "Q4 2026",
    caption: "Engineering",
    items: [
      {
        title: "Quantum-Ready Crypto",
        body:
          "Migrating the data plane to post-quantum primitives ahead of regulatory deadlines, with zero-downtime cutover.",
        status: "planned",
        icon: "lock",
      },
      {
        title: "Operator Co-Pilot",
        body:
          "First-party assistant for plant, fleet and trading-floor operators — instrumented for cognitive load, not novelty.",
        status: "planned",
        icon: "support_agent",
      },
    ],
  },
  {
    q: "2027 +",
    caption: "Horizon",
    items: [
      {
        title: "Civic Infrastructure SDK",
        body:
          "An open SDK for public-sector partners to build sovereign intelligence systems on the OC-Intelligence substrate.",
        status: "horizon",
        icon: "public",
      },
      {
        title: "Long-Horizon Research Lab",
        body:
          "A standing R&D programme into post-LLM reasoning architectures, in partnership with two European universities.",
        status: "horizon",
        icon: "biotech",
      },
    ],
  },
];

const themes = [
  {
    icon: "psychology",
    title: "Calm Cognition",
    body:
      "Reduce the cognitive tax of every interface our users touch — measured in saccades, not clicks.",
  },
  {
    icon: "shield",
    title: "Resilient Substrate",
    body:
      "Make every dependency replaceable, every secret rotatable, every failure observable.",
  },
  {
    icon: "diversity_3",
    title: "Civic Intelligence",
    body:
      "Build for the institutions society depends on — hospitals, grids, courts — not just the ones with the biggest budgets.",
  },
];

export default function RoadmapPage() {
  return (
    <>
      <Nav />
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-8 pt-20 pb-20">
          <div className="absolute -top-12 -left-12 w-96 h-96 ethereal-orb-secondary rounded-full -z-10" />
          <div className="absolute bottom-0 -right-12 w-80 h-80 ethereal-orb-primary rounded-full -z-10" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                Engineering Roadmap
              </span>
              <h1 className="font-display text-5xl font-bold tracking-tight text-on-background mb-6 leading-[1.1]">
                Where the{" "}
                <span className="text-gradient">substrate</span> is heading.
              </h1>
              <p className="text-lg text-on-surface-variant mb-10 max-w-xl">
                A public, opinionated view of the next eighteen months of work.
                We share it because partners deserve foresight, not surprise —
                and because methodology without horizon is maintenance.
              </p>
              <div className="flex flex-wrap gap-4 items-center">
                <Link
                  href="/contact"
                  className="active:scale-95 transition-transform silk-gradient text-white px-8 py-4 rounded-xl font-display font-bold text-base shadow-xl shadow-indigo-500/25 inline-block"
                >
                  Influence the Roadmap
                </Link>
                <Link
                  href="/methodology"
                  className="active:scale-95 transition-transform glass-card text-on-background px-8 py-4 rounded-xl font-display font-bold text-base light-leak-border inline-block"
                >
                  See the Methodology
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative glass-card light-leak-border rounded-3xl p-4 aspect-square overflow-hidden">
                <AbstractVisual className="w-full h-full rounded-2xl" variant="circuit" />
              </div>
            </div>
          </div>
        </section>

        {/* Strategic themes */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="text-center mb-20 max-w-2xl mx-auto">
            <span className="font-display text-xs font-semibold text-secondary mb-4 inline-block tracking-[0.2em] uppercase">
              Strategic Themes
            </span>
            <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
              Three threads run through every quarter
            </h2>
          </Reveal>
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {themes.map((t) => (
              <div
                key={t.title}
                className="glass-card light-leak-border rounded-xl p-10"
              >
                <div className="w-12 h-12 rounded-xl silk-gradient text-white flex items-center justify-center mb-6 shadow-lg">
                  <Icon name={t.icon} />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-4">
                  {t.title}
                </h3>
                <p className="text-base text-on-surface-variant">{t.body}</p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Quarter timeline */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="text-center mb-20 max-w-2xl mx-auto">
            <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
              The Timeline
            </span>
            <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
              From shipping today to the horizon
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              {(Object.keys(statusStyle) as Status[]).map((s) => (
                <span
                  key={s}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide ${statusStyle[s].cls}`}
                >
                  {statusStyle[s].label}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-secondary/30 to-transparent -translate-x-px" />
            <Reveal stagger className="space-y-10">
              {quarters.map((quarter, qi) => (
                <div key={quarter.q} className="relative pl-16 md:pl-0">
                  <div
                    className={`md:grid md:grid-cols-12 md:gap-10 items-start ${
                      qi % 2 === 0 ? "" : "md:[&>:first-child]:order-2"
                    }`}
                  >
                    <div className="md:col-span-5 mb-6 md:mb-0 md:text-right">
                      <span className="font-display text-xs font-semibold uppercase tracking-widest text-primary">
                        {quarter.caption}
                      </span>
                      <p className="font-display text-5xl font-bold tracking-tight text-on-background mt-2">
                        {quarter.q}
                      </p>
                    </div>
                    <div className="hidden md:flex md:col-span-2 justify-center">
                      <span className="w-5 h-5 rounded-full silk-gradient ring-4 ring-white shadow-lg shadow-primary/30 mt-3" />
                    </div>
                    <div className="md:col-span-5 space-y-4">
                      {quarter.items.map((item) => (
                        <div
                          key={item.title}
                          className="glass-card light-leak-border rounded-xl p-6"
                        >
                          <div className="flex items-start gap-4 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                              <Icon name={item.icon} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <h3 className="font-display text-base font-semibold">
                                  {item.title}
                                </h3>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide ${
                                    statusStyle[item.status].cls
                                  }`}
                                >
                                  {statusStyle[item.status].label}
                                </span>
                              </div>
                              <p className="text-sm text-on-surface-variant">
                                {item.body}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <span className="md:hidden absolute left-4 top-2 w-5 h-5 rounded-full silk-gradient ring-4 ring-white" />
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Stewardship */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="glass-card light-leak-border rounded-3xl p-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center overflow-hidden relative">
            <div className="absolute -top-20 -right-20 w-72 h-72 ethereal-orb-primary rounded-full -z-10" />
            <div>
              <span className="font-display text-xs font-semibold text-secondary mb-4 inline-block tracking-[0.2em] uppercase">
                How we steer it
              </span>
              <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
                The roadmap is opinionated, not fixed.
              </h2>
              <p className="text-lg text-on-surface-variant mb-6">
                Every quarter, principal engineers and partner enterprises sit
                in a single room and re-rank the work. Items move; promises
                don&apos;t. If a milestone slips, you hear it from us first.
              </p>
              <ul className="space-y-2 text-base text-on-surface-variant">
                <li className="flex items-start gap-2">
                  <Icon name="check_circle" className="text-primary text-base mt-1" />
                  Quarterly horizon resets with named partners
                </li>
                <li className="flex items-start gap-2">
                  <Icon name="check_circle" className="text-primary text-base mt-1" />
                  Public changelog of milestone movement
                </li>
                <li className="flex items-start gap-2">
                  <Icon name="check_circle" className="text-primary text-base mt-1" />
                  Ethics review on every horizon item
                </li>
              </ul>
            </div>
            <div className="bg-on-background text-white rounded-2xl p-10 relative overflow-hidden">
              <p className="text-xs font-semibold uppercase tracking-widest text-inverse-primary mb-4">
                Last horizon reset
              </p>
              <p className="font-display text-5xl font-bold tracking-tight mb-6">
                12 days ago
              </p>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span className="text-sm text-white/80">Items advanced</span>
                  <span className="font-display font-bold">3</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span className="text-sm text-white/80">Items deferred</span>
                  <span className="font-display font-bold">1</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span className="text-sm text-white/80">New from partners</span>
                  <span className="font-display font-bold">2</span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-8 my-20">
          <Reveal className="silk-gradient rounded-3xl p-20 text-white text-center relative overflow-hidden shadow-2xl shadow-indigo-500/30">
            <h2 className="font-display text-5xl font-bold tracking-tight mb-6">
              Help shape the next quarter.
            </h2>
            <p className="text-lg mb-10 max-w-2xl mx-auto opacity-90">
              Partner enterprises sit in our quarterly horizon reset. If your
              operation depends on what we build, you should be in the room.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-primary px-10 py-6 rounded-xl font-display font-bold text-lg active:scale-95 transition-transform shadow-xl"
            >
              Request a Partner Seat
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
