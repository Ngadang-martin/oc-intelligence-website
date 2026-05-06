import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import AbstractVisual from "../components/AbstractVisual";
import Reveal from "../components/Reveal";

export const metadata = {
  title: "About — OC-Intelligence",
  description:
    "Our philosophy: ethereal precision in digital intelligence — innovation, senior expertise and scalable architecture.",
};

export default function AboutPage() {
  return (
    <>
      <Nav active="/about" />
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-8 pt-20 pb-20">
          <div className="absolute -top-12 -left-12 w-64 h-64 ethereal-orb-primary rounded-full" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center relative z-10">
            <div>
              <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                Philosophy
              </span>
              <h1 className="font-display text-5xl font-bold tracking-tight text-on-background mb-6 leading-[1.1]">
                Ethereal Precision in
                <br />
                <span className="text-gradient">Digital Intelligence.</span>
              </h1>
              <p className="text-lg text-on-surface-variant mb-10 max-w-xl">
                We build intelligent systems designed for the most serious
                business and societal challenges. Our approach combines rigorous
                engineering with visionary innovation to deliver scalable
                architectures that endure.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/methodology"
                  className="active:scale-95 transition-transform silk-gradient text-white px-8 py-4 rounded-xl font-display font-bold text-base shadow-xl shadow-indigo-500/25 inline-block"
                >
                  Our Methodology
                </Link>
                <Link
                  href="/roadmap"
                  className="active:scale-95 transition-transform glass-card text-on-background px-8 py-4 rounded-xl font-display font-bold text-base light-leak-border inline-block"
                >
                  View Roadmap
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative glass-card rounded-3xl light-leak-border p-4 aspect-square overflow-hidden">
                <AbstractVisual className="w-full h-full rounded-2xl" variant="studio" />
              </div>
              <div className="absolute -bottom-8 -right-8 glass-card light-leak-border rounded-xl p-6 flex items-center gap-4 z-20 shadow-xl float-bob">
                <div className="w-12 h-12 rounded-md silk-gradient flex items-center justify-center text-white">
                  <Icon name="deployed_code" fill />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                    System Health
                  </p>
                  <p className="font-display text-2xl font-semibold">99.9% Reliable</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Bento */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="text-center mb-20">
            <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
              Our Mission &amp; Principles
            </h2>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
              We believe that complexity is a choice, and clarity is a
              discipline. These three pillars define every system we engineer.
            </p>
          </Reveal>
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Innovation */}
            <div className="md:col-span-7 glass-card light-leak-border p-10 rounded-xl min-h-[400px] flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-full silk-gradient flex items-center justify-center text-white mb-6 shadow-lg">
                  <Icon name="lightbulb" />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-4">
                  Innovation-First Mindset
                </h3>
                <p className="text-base text-on-surface-variant max-w-md">
                  We don&apos;t just solve problems; we redefine the parameters of
                  what&apos;s possible. Our R&amp;D lab focuses on translating
                  emerging AI theories into practical business logic.
                </p>
              </div>
              <div className="flex items-center -space-x-4 mt-10">
                <div className="w-10 h-10 rounded-full silk-gradient ring-2 ring-white" />
                <div className="w-10 h-10 rounded-full bg-tertiary ring-2 ring-white" />
                <div className="px-4 h-10 rounded-full bg-primary-fixed text-primary text-xs font-semibold flex items-center ring-2 ring-white">
                  +12 PhDs
                </div>
              </div>
            </div>

            {/* Expertise */}
            <div className="md:col-span-5 bg-on-background text-white rounded-xl p-10 flex flex-col">
              <Icon name="terminal" className="text-inverse-primary text-4xl mb-6" />
              <h3 className="font-display text-2xl font-semibold mb-4 text-white">
                Senior Engineering Expertise
              </h3>
              <p className="text-base text-white/70 mb-10">
                Average of 15 years in distributed systems and intelligence
                modeling. No junior hand-offs.
              </p>
              <div className="mt-auto">
                <div className="flex justify-between items-center py-4 border-b border-white/10">
                  <span className="text-sm text-white/80">Architecture Design</span>
                  <span className="font-display font-bold">100%</span>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-white/10">
                  <span className="text-sm text-white/80">Model Optimization</span>
                  <span className="font-display font-bold">98%</span>
                </div>
              </div>
            </div>

            {/* Scalable Architecture */}
            <div className="md:col-span-12 glass-card light-leak-border rounded-xl p-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold mb-4">Scalable Architecture</h3>
                <p className="text-base text-on-surface-variant mb-6">
                  Our systems are built to grow from local prototypes to global
                  infrastructure. We prioritize modularity and elastic scaling
                  to ensure your investment remains future-proof.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Cloud Native", "Auto-Scaling", "Zero-Trust"].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-surface-container rounded-2xl h-64 overflow-hidden relative">
                <AbstractVisual className="w-full h-full" variant="circuit" />
              </div>
            </div>
          </Reveal>
        </section>

        {/* Philosophy */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="relative glass-card light-leak-border rounded-[40px] p-20 overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-fixed/40 to-transparent pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <span className="font-display text-xs font-semibold text-secondary mb-4 inline-block tracking-[0.2em] uppercase">
                Our Ethics
              </span>
              <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-6">
                Intelligence for Societal Progress
              </h2>
              <p className="text-lg text-on-surface-variant mb-4">
                We reject the notion that technology is neutral. At
                OC-Intelligence, every algorithm is evaluated for its long-term
                impact on social cohesion and market stability.
              </p>
              <p className="text-lg text-on-surface-variant mb-10">
                Our philosophy is rooted in &ldquo;Human-Centric Precision&rdquo;—where
                the machine handles the complexity so humans can focus on the
                empathy, creativity, and wisdom that digital systems cannot
                replicate.
              </p>
              <div className="flex items-center gap-10">
                <div>
                  <p className="font-display text-5xl font-bold tracking-tight text-gradient">94%</p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mt-1">
                    Efficiency Gain
                  </p>
                </div>
                <div className="w-px h-12 bg-outline-variant" />
                <div>
                  <p className="font-display text-5xl font-bold tracking-tight text-gradient">0.0ms</p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mt-1">
                    Legacy Debt
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Founder */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl glass-card light-leak-border overflow-hidden flex items-end p-6 relative">
                  <div className="absolute inset-0 silk-gradient opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-background/50 via-transparent to-transparent" />
                  <div className="relative z-10 text-white">
                    <p className="text-xs font-semibold uppercase tracking-widest opacity-80 mb-1">
                      Founder &amp; Principal Engineer
                    </p>
                    <p className="font-display text-3xl font-bold tracking-tight">
                      Ngadang Martin .W
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 glass-card light-leak-border rounded-xl p-4 flex items-center gap-3 shadow-xl float-bob">
                  <div className="w-10 h-10 rounded-md silk-gradient flex items-center justify-center text-white">
                    <Icon name="signature" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                      Engineering since
                    </p>
                    <p className="font-display font-bold">2021</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                The Founder
              </span>
              <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-6">
                A practice built around one stubborn idea.
              </h2>
              <p className="text-lg text-on-surface-variant mb-4">
                OC-Intelligence began as a personal refusal — a refusal to
                build software that needs a manual to be safe, or a vendor to
                stay alive. After fifteen years in distributed systems and
                applied intelligence, our founder set out to engineer a
                practice where the senior person who scoped the work is also
                the senior person who ships it.
              </p>
              <p className="text-lg text-on-surface-variant mb-10">
                That stubborn idea still defines us. There are no junior
                hand-offs, no offshore black boxes, no &ldquo;we&apos;ll
                circle back.&rdquo; If we put our name on it, we wrote it.
              </p>
              <blockquote className="border-l-2 border-primary pl-6 py-2 text-lg italic text-on-background mb-10 max-w-xl">
                &ldquo;If a system can&apos;t be explained calmly to the
                operator who runs it, it isn&apos;t finished — no matter how
                impressive the demo.&rdquo;
              </blockquote>
              <div className="flex flex-wrap gap-2">
                {[
                  "Distributed Systems",
                  "Applied Intelligence",
                  "Civic Infrastructure",
                  "Calm Cognition",
                ].map((t) => (
                  <span
                    key={t}
                    className="px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wide"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Team */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="text-center mb-20 max-w-2xl mx-auto">
            <span className="font-display text-xs font-semibold text-secondary mb-4 inline-block tracking-[0.2em] uppercase">
              The Team
            </span>
            <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
              Senior people doing senior work
            </h2>
            <p className="text-lg text-on-surface-variant">
              A small bench of principal engineers and domain leads who scope,
              build, and steward the systems we ship. Average tenure: fifteen
              years.
            </p>
          </Reveal>
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Ngadang Martin",
                role: "Founder & Data scientist",
                bio: "Latency-budgeted inference, distributed CRDT state, and the runtime under most of what we ship.",
                tags: ["Data", "JS", "Python", "AI"],
              },
              // {
              //   name: "Marcus Aldred",
              //   role: "Principal Engineer · Edge & IoT",
              //   bio: "Hardware-attested edge nodes, certified inference, and the software that makes a fleet feel like one machine.",
              //   tags: ["Edge", "Embedded", "Hardware"],
              // },
              // {
              //   name: "Anouk Verbeek",
              //   role: "Lead · Privacy & Compliance",
              //   bio: "Federated reasoning, multi-jurisdiction audit, and the difference between a checklist and a substrate.",
              //   tags: ["Privacy", "Federated", "Audit"],
              // },
              // {
              //   name: "Imelda Park",
              //   role: "Lead · Operator Experience",
              //   bio: "Saccade-instrumented surfaces and the discipline of measuring cognitive load like it's a real metric.",
              //   tags: ["UX", "Cognitive Load", "Ops"],
              // },
            ].map((p, i) => (
              <div
                key={p.name}
                className="glass-card light-leak-border rounded-xl p-6 flex flex-col"
              >
                <div
                  className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white font-display font-bold text-xl shadow-lg ${
                    i % 2 === 0 ? "silk-gradient" : "bg-on-background"
                  }`}
                >
                  {p.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 className="font-display text-lg font-semibold mb-1">
                  {p.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mb-4">
                  {p.role}
                </p>
                <p className="text-sm text-on-surface-variant mb-6 flex-1">
                  {p.bio}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-primary/8 text-primary rounded-full text-[11px] font-semibold uppercase tracking-wide"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-10 text-center">
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-primary font-display font-semibold hover:underline underline-offset-4"
            >
              See open roles
              <Icon name="arrow_forward" />
            </Link>
          </Reveal>
        </section>

        {/* Vision */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="relative glass-card light-leak-border rounded-3xl p-20 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-96 h-96 ethereal-orb-primary rounded-full -z-0" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 ethereal-orb-secondary rounded-full -z-0" />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
              <div className="md:col-span-5">
                <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                  Vision &amp; Goals
                </span>
                <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-6">
                  Build the calm intelligence the next decade depends on.
                </h2>
                <p className="text-lg text-on-surface-variant mb-6">
                  We&apos;re not chasing the cycle. We&apos;re building toward a
                  world where the institutions society depends on — hospitals,
                  grids, courts, classrooms — run on systems their operators
                  understand and trust without effort.
                </p>
                <p className="text-base text-on-surface-variant">
                  Three commitments anchor every quarter we plan.
                </p>
              </div>
              <div className="md:col-span-7 space-y-4">
                {[
                  {
                    icon: "psychology",
                    title: "Reduce cognitive tax",
                    body:
                      "Treat operator attention as the scarcest resource in the system. Measure it. Defend it.",
                  },
                  {
                    icon: "diversity_3",
                    title: "Serve civic infrastructure",
                    body:
                      "Build for the institutions society relies on, not just the ones with the biggest budgets.",
                  },
                  {
                    icon: "balance",
                    title: "Engineer ethics, don't append it",
                    body:
                      "Drift, fairness, and societal impact are first-class metrics — instrumented like throughput.",
                  },
                ].map((g) => (
                  <div
                    key={g.title}
                    className="frosted-glass light-leak-border rounded-xl p-6 flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl silk-gradient text-white flex items-center justify-center shrink-0 shadow-lg">
                      <Icon name={g.icon} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold mb-1">
                        {g.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant">{g.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* CTA */}
        <Reveal>
        <section className="max-w-7xl mx-auto px-8 py-20 text-center">
          <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
            Ready to engineer the future?
          </h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
            Whether you&apos;re facing a critical infrastructure bottleneck or
            looking to pioneer a new intelligent service, our senior consultants
            are ready to assist.
          </p>
          <form className="glass-card light-leak-border rounded-full p-2 max-w-xl mx-auto flex items-center gap-2">
            <input
              type="email"
              placeholder="Enter your business email"
              className="flex-1 bg-transparent px-6 py-3 outline-none text-base placeholder:text-on-surface-variant"
            />
            <Link
              href="/contact"
              className="bg-on-background text-white hover:bg-primary transition-colors px-6 py-3 rounded-full font-display font-semibold text-sm"
            >
              Connect
            </Link>
          </form>
        </section>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
