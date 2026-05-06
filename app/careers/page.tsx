import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import AbstractVisual from "../components/AbstractVisual";
import Reveal from "../components/Reveal";

export const metadata = {
  title: "Careers — OC-Intelligence",
  description:
    "Join a small bench of senior engineers building the calm intelligence the next decade depends on.",
};

const values = [
  {
    icon: "psychology",
    title: "Senior or nothing",
    body:
      "Every engineer here is the senior person on their work. No hand-offs to less-experienced teams; no offshore black boxes.",
  },
  {
    icon: "diversity_3",
    title: "Civic by default",
    body:
      "We choose engagements where the work matters — hospitals, grids, courts, classrooms. The cycle pays the same; the work pays in different currency.",
  },
  {
    icon: "balance",
    title: "Calm over clever",
    body:
      "We instrument cognitive load like a real metric. We refuse cleverness that costs the operator their attention.",
  },
  {
    icon: "all_inclusive",
    title: "Stewardship, not shipment",
    body:
      "We stay with what we build. Quarterly horizon resets, ethics reviews, and a public changelog of what moved.",
  },
];

type Role = {
  title: string;
  location: string;
  type: string;
  body: string;
  skills: string[];
};

const roles: Role[] = [
  // {
  //   title: "Principal Engineer · Reasoning Substrate",
  //   location: "London / Remote (UK or EU)",
  //   type: "Full-time",
  //   body:
  //     "Lead the runtime under most of what we ship — latency-budgeted inference, distributed CRDT state, observability from line one.",
  //   skills: ["Rust", "Distributed Systems", "Inference Runtimes"],
  // },
  // {
  //   title: "Senior Engineer · Edge & IoT",
  //   location: "London / On-site for fleet visits",
  //   type: "Full-time",
  //   body:
  //     "Hardware-attested edge nodes, certified inference, and the software that makes a 240-airframe fleet feel like one machine.",
  //   skills: ["Embedded", "Edge", "Hardware Security"],
  // },
  // {
  //   title: "Lead · Privacy & Compliance Engineering",
  //   location: "Zurich / Remote (EU)",
  //   type: "Full-time",
  //   body:
  //     "Build the substrate-level privacy posture our healthcare and civic engagements depend on. Treat compliance as architecture, not a checklist.",
  //   skills: ["Federated Learning", "Audit", "Multi-jurisdiction"],
  // },
  // {
  //   title: "Operator Experience Designer",
  //   location: "London / Remote (UK)",
  //   type: "Full-time",
  //   body:
  //     "Design for measured cognitive load, not for opinions. Saccade-instrumented surfaces, calm interfaces, real operator interviews.",
  //   skills: ["Design", "Cognitive Load", "Operator Research"],
  // },
  // {
  //   title: "Research Engineer · Long Horizon",
  //   location: "Open / Embedded with university partners",
  //   type: "Full-time / Sabbatical-friendly",
  //   body:
  //     "Work inside our standing R&D programme on post-LLM reasoning architectures. Publish openly; ship rarely; think slowly.",
  //   skills: ["ML Research", "Publication", "Patience"],
  // },
];

const process = [
  {
    n: "01",
    title: "A real conversation",
    body:
      "A 60-minute call with a principal engineer. No screens, no live coding. We talk about the work you're proudest of and the work you're least proud of.",
  },
  {
    n: "02",
    title: "A take-home, properly paid",
    body:
      "A small, scoped problem you'd actually meet on the job — not a brain-teaser. We pay for your time, regardless of outcome.",
  },
  {
    n: "03",
    title: "A working day",
    body:
      "You spend a day with the team — paired, in-context, on real work-in-progress. Both sides decide whether this is the place.",
  },
  {
    n: "04",
    title: "A clean offer",
    body:
      "Single page. Plain numbers. Equity, comp, and stewardship terms — written so a partner could read them.",
  },
];

const benefits = [
  { icon: "payments", title: "Top-decile compensation", body: "Cash + equity that respects fifteen-year benchmarks." },
  { icon: "schedule", title: "32-hour core week", body: "Four focused days. The fifth for research, partners, or rest." },
  { icon: "flight", title: "Annual fleet visits", body: "On-site time with our partner operators — calls don't substitute." },
  { icon: "menu_book", title: "Open-publication budget", body: "We pay for your conference talks, papers, and writing time." },
  { icon: "spa", title: "Six-week sabbatical at year five", body: "Fully funded, no questions asked. Patience compounds." },
  { icon: "health_and_safety", title: "Top-tier health & wellbeing cover", body: "For you and your immediate household, in every region we operate." },
];

export default function CareersPage() {
  return (
    <>
      <Nav />
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-8 pt-20 pb-20">
          <div className="absolute -top-12 -left-12 w-96 h-96 ethereal-orb-primary rounded-full -z-10" />
          <div className="absolute bottom-0 -right-12 w-80 h-80 ethereal-orb-secondary rounded-full -z-10" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                Careers
              </span>
              <h1 className="font-display text-5xl font-bold tracking-tight text-on-background mb-6 leading-[1.1]">
                Senior people.{" "}
                <span className="text-gradient">Senior work.</span>{" "}
                Calmly done.
              </h1>
              <p className="text-lg text-on-surface-variant mb-10 max-w-xl">
                We&apos;re a small bench of principal engineers and domain leads
                building the substrate civic and enterprise institutions depend
                on. We don&apos;t scale headcount; we scale care.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#open-roles"
                  className="active:scale-95 transition-transform silk-gradient text-white px-8 py-4 rounded-xl font-display font-bold text-base shadow-xl shadow-indigo-500/25 inline-block"
                >
                  See Open Roles
                </Link>
                <Link
                  href="/methodology"
                  className="active:scale-95 transition-transform glass-card text-on-background px-8 py-4 rounded-xl font-display font-bold text-base light-leak-border inline-block"
                >
                  How We Build
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-10 max-w-md">
                <div>
                  <p className="font-display text-2xl font-bold text-gradient">15+ yrs</p>
                  <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mt-1">
                    Avg. tenure
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-gradient">32h</p>
                  <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mt-1">
                    Core week
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-gradient">0</p>
                  <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mt-1">
                    Junior hand-offs
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative glass-card light-leak-border rounded-3xl p-4 aspect-square overflow-hidden">
                <AbstractVisual className="w-full h-full rounded-2xl" variant="studio" />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="text-center mb-20 max-w-2xl mx-auto">
            <span className="font-display text-xs font-semibold text-secondary mb-4 inline-block tracking-[0.2em] uppercase">
              The Bench
            </span>
            <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
              Four operating principles.
            </h2>
            <p className="text-lg text-on-surface-variant">
              These aren&apos;t posters; they decide what we ship and what we
              decline. If they describe how you already work, we should talk.
            </p>
          </Reveal>
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="glass-card light-leak-border rounded-xl p-10 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl silk-gradient text-white flex items-center justify-center mb-6 shadow-lg">
                  <Icon name={v.icon} />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-4">
                  {v.title}
                </h3>
                <p className="text-base text-on-surface-variant">{v.body}</p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Open Roles */}
        <section
          id="open-roles"
          className="max-w-7xl mx-auto px-8 py-20 scroll-mt-24"
        >
          <Reveal className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                Open Roles
              </span>
              <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background">
                Roles open right now
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant max-w-sm">
              Don&apos;t see your title? Reach out anyway — we&apos;d rather
              meet a remarkable engineer than fill a job description.
            </p>
          </Reveal>
          <Reveal stagger className="space-y-4">
            { roles.length> 0 ? roles.map((r) => (
              <div
                key={r.title}
                className="glass-card light-leak-border rounded-xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start group hover:shadow-xl hover:shadow-primary/10 transition-shadow"
              >
                <div className="md:col-span-7">
                  <h3 className="font-display text-xl md:text-2xl font-semibold mb-2">
                    {r.title}
                  </h3>
                  <p className="text-base text-on-surface-variant mb-4">
                    {r.body}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {r.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-[11px] font-semibold uppercase tracking-wide"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-3 space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-1">
                      Location
                    </p>
                    <p className="text-sm font-display font-semibold flex items-center gap-1.5">
                      <Icon name="location_on" className="text-primary text-base" />
                      {r.location}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-1">
                      Engagement
                    </p>
                    <p className="text-sm font-display font-semibold flex items-center gap-1.5">
                      <Icon name="schedule" className="text-primary text-base" />
                      {r.type}
                    </p>
                  </div>
                </div>
                <div className="md:col-span-2 flex md:justify-end items-start">
                  <Link
                    href={`/contact?role=${encodeURIComponent(r.title)}`}
                    className="inline-flex items-center gap-2 silk-gradient text-white px-5 py-3 rounded-xl font-display font-semibold text-sm shadow-lg shadow-indigo-500/25 active:scale-95 transition-transform"
                  >
                    Apply
                    <Icon
                      name="arrow_forward"
                      className="text-base transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            )) : <p className="text-center text-on-surface-variant italic">No open roles right now — check back soon!</p>}
          </Reveal>
        </section>

        {/* Process */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="text-center mb-20 max-w-2xl mx-auto">
            <span className="font-display text-xs font-semibold text-secondary mb-4 inline-block tracking-[0.2em] uppercase">
              The Process
            </span>
            <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
              Four steps. No theatre.
            </h2>
            <p className="text-lg text-on-surface-variant">
              Hiring is the most important system we run. We treat your time
              like a partner&apos;s.
            </p>
          </Reveal>
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p) => (
              <div
                key={p.n}
                className="glass-card light-leak-border rounded-xl p-10 flex flex-col"
              >
                <p className="font-display text-5xl font-bold text-gradient mb-6">
                  {p.n}
                </p>
                <h3 className="font-display text-xl font-semibold mb-4">
                  {p.title}
                </h3>
                <p className="text-sm text-on-surface-variant">{p.body}</p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Benefits */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="relative glass-card light-leak-border rounded-3xl p-20 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 ethereal-orb-primary rounded-full -z-0" />
            <div className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10 items-end">
                <div className="md:col-span-7">
                  <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                    What You Get
                  </span>
                  <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background">
                    Compensation that respects the seniority we ask for.
                  </h2>
                </div>
                <div className="md:col-span-5 text-base text-on-surface-variant">
                  We don&apos;t game your offer with theatrical perks. We pay
                  well, we protect your time, and we invest in your craft for
                  the long horizon.
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {benefits.map((b) => (
                  <div
                    key={b.title}
                    className="frosted-glass light-leak-border rounded-xl p-6 flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Icon name={b.icon} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold mb-1">
                        {b.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant">{b.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-8 my-20">
          <Reveal className="silk-gradient rounded-3xl p-20 text-white text-center relative overflow-hidden shadow-2xl shadow-indigo-500/30">
            <h2 className="font-display text-5xl font-bold tracking-tight mb-6">
              Don&apos;t see the role?
            </h2>
            <p className="text-lg mb-10 max-w-2xl mx-auto opacity-90">
              We&apos;d rather meet a remarkable engineer than fill a job
              description. If you&apos;ve been quietly building serious systems
              and want a team that takes that as the baseline — write to us.
            </p>
            <Link
              href="/contact?role=open-application"
              className="inline-block bg-white text-primary px-10 py-6 rounded-xl font-display font-bold text-lg active:scale-95 transition-transform shadow-xl"
            >
              Send an Open Application
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
