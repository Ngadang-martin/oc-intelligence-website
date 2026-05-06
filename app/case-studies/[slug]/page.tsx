import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Icon from "../../components/Icon";
import AbstractVisual from "../../components/AbstractVisual";
import Reveal from "../../components/Reveal";
import { caseStudies, getCaseStudy, getRelatedCaseStudies } from "../_data";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case Study — OC-Intelligence" };
  return {
    title: `${study.title} — OC-Intelligence`,
    description: study.summary,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const related = getRelatedCaseStudies(study.slug, 3);

  const accent =
    study.industryAccent === "secondary"
      ? "text-secondary"
      : "text-primary";
  const accentBg =
    study.industryAccent === "secondary"
      ? "bg-secondary/10 text-secondary"
      : "bg-primary/10 text-primary";

  return (
    <>
      <Nav active="/case-studies" />
      <main className="overflow-x-hidden">
        {/* Breadcrumb / Back link */}
        <div className="max-w-7xl mx-auto px-8 pt-10">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary transition-colors group"
          >
            <Icon
              name="arrow_back"
              className="text-base transition-transform group-hover:-translate-x-0.5"
            />
            All case studies
          </Link>
        </div>

        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-8 pt-10 pb-20 overflow-hidden">
          <div className="absolute -top-12 -left-20 w-96 h-96 ethereal-orb-primary rounded-full -z-10" />
          <div className="absolute bottom-0 -right-20 w-96 h-96 ethereal-orb-secondary rounded-full -z-10" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2 mb-6">
                <span
                  className={`px-3 py-1 ${accentBg} rounded-full text-xs font-semibold uppercase tracking-wide`}
                >
                  {study.industry}
                </span>
                {study.tags
                  ?.filter((t) => t !== study.industry)
                  .map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-on-background/5 text-on-background/70 rounded-full text-xs font-semibold uppercase tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
              </div>
              <h1 className="font-display text-5xl font-bold tracking-tight text-on-background mb-6 leading-[1.1]">
                {study.title}
              </h1>
              <p className="text-lg text-on-surface-variant mb-10 max-w-2xl">
                {study.summary}
              </p>
              <div className="grid grid-cols-2 gap-6 max-w-md">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-1">
                    Engagement
                  </p>
                  <p className="font-display font-semibold">{study.duration}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-1">
                    Team
                  </p>
                  <p className="font-display font-semibold">{study.team}</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative glass-card light-leak-border rounded-3xl p-4 aspect-square overflow-hidden">
                <AbstractVisual
                  className="w-full h-full rounded-2xl"
                  variant={study.visual}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Headline metrics */}
        <section className="max-w-7xl mx-auto px-8 pb-20">
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {study.metrics.map((m) => (
              <div
                key={m.label}
                className="glass-card light-leak-border rounded-xl p-10"
              >
                <p
                  className={`font-display text-5xl font-bold tracking-tight ${
                    m.tone === "secondary"
                      ? "text-secondary"
                      : m.tone === "primary"
                      ? "text-gradient"
                      : "text-on-background"
                  }`}
                >
                  {m.value}
                </p>
                <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mt-2">
                  {m.label}
                </p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Context */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-4">
              <span
                className={`font-display text-xs font-semibold mb-4 inline-block tracking-[0.2em] uppercase ${accent}`}
              >
                The Context
              </span>
              <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background">
                Where the operation was, before us.
              </h2>
            </div>
            <div className="md:col-span-8 space-y-6">
              {study.context.map((p, i) => (
                <p
                  key={i}
                  className="text-lg text-on-surface-variant leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Approach */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="text-center max-w-2xl mx-auto mb-20">
            <span className="font-display text-xs font-semibold text-secondary mb-4 inline-block tracking-[0.2em] uppercase">
              The Approach
            </span>
            <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-4">
              What we built, and why it had to be built that way.
            </h2>
            <p className="text-lg text-on-surface-variant">
              {study.approachIntro}
            </p>
          </Reveal>
          <Reveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {study.approach.map((a) => (
              <div
                key={a.title}
                className="glass-card light-leak-border rounded-xl p-10"
              >
                <div className="w-12 h-12 rounded-xl silk-gradient text-white flex items-center justify-center mb-6 shadow-lg">
                  <Icon name={a.icon} />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-4">
                  {a.title}
                </h3>
                <p className="text-base text-on-surface-variant">{a.body}</p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Results */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="relative glass-card light-leak-border rounded-3xl p-20 overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-fixed/30 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                The Outcome
              </span>
              <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-10 max-w-xl">
                Measured against the hard numbers, not the hype.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {study.results.map((r) => (
                  <div key={r.label}>
                    <p className="font-display text-5xl font-bold tracking-tight text-gradient">
                      {r.value}
                    </p>
                    <p className="font-display font-semibold mt-2">
                      {r.label}
                    </p>
                    {r.sub && (
                      <p className="text-sm text-on-surface-variant mt-1">
                        {r.sub}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Quote */}
        <section className="py-20 bg-white/30 border-y border-outline-variant/30">
          <Reveal className="max-w-4xl mx-auto px-8 text-center">
            <Icon
              name="format_quote"
              fill
              className="text-primary mb-6"
              style={{ fontSize: "48px" }}
            />
            <blockquote className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background mb-6">
              &ldquo;{study.quote.text}&rdquo;
            </blockquote>
            <p className="font-display font-bold text-on-background">
              {study.quote.author}
            </p>
            <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant mt-1">
              {study.quote.role}
            </p>
          </Reveal>
        </section>

        {/* Stack */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-4">
              <span className="font-display text-xs font-semibold text-secondary mb-4 inline-block tracking-[0.2em] uppercase">
                The Substrate
              </span>
              <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background">
                The components we leaned on.
              </h2>
            </div>
            <div className="md:col-span-8 flex flex-wrap gap-2">
              {study.stack.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-display font-semibold"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="max-w-7xl mx-auto px-8 py-20">
            <Reveal className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
                  Keep Reading
                </span>
                <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight text-on-background">
                  Other engagements
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="text-primary font-display font-semibold hover:underline underline-offset-4"
              >
                See all →
              </Link>
            </Reveal>
            <Reveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/case-studies/${r.slug}`}
                  className="glass-card light-leak-border rounded-xl overflow-hidden group flex flex-col"
                >
                  <div className="aspect-video overflow-hidden">
                    <AbstractVisual
                      className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                      variant={r.visual}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wide mb-2 ${
                        r.industryAccent === "secondary"
                          ? "text-secondary"
                          : "text-primary"
                      }`}
                    >
                      {r.industry}
                    </span>
                    <h3 className="font-display text-2xl font-semibold mb-4">
                      {r.title}
                    </h3>
                    <p className="text-base text-on-surface-variant mb-4 line-clamp-3">
                      {r.summary}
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
              ))}
            </Reveal>
          </section>
        )}

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-8 my-20">
          <Reveal className="silk-gradient rounded-3xl p-20 text-white text-center relative overflow-hidden shadow-2xl shadow-indigo-500/30">
            <h2 className="font-display text-5xl font-bold tracking-tight mb-6">
              Ready to write your own case?
            </h2>
            <p className="text-lg mb-10 max-w-2xl mx-auto opacity-90">
              Most engagements begin with a 90-minute strategic audit. Bring
              your hardest operational problem; we&apos;ll bring senior
              engineers and a refusal to over-promise.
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
