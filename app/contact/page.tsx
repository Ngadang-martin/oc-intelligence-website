import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import AbstractVisual from "../components/AbstractVisual";
import Reveal from "../components/Reveal";

export const metadata = {
  title: "Contact — OC-Intelligence",
  description:
    "Engage with OC-Intelligence's senior strategy team to architect ethereal precision into your enterprise.",
};

const scopes = ["Strategic Audit", "Implementation", "Full Partnership"];
const industries = [
  "FinTech & Digital Assets",
  "Advanced Manufacturing",
  "Bio-Intelligence",
  "Aerospace & Defense",
];

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="max-w-3xl mx-auto px-8 text-center pt-20 pb-20">
          <span className="font-display text-xs font-semibold text-primary mb-4 inline-block tracking-[0.2em] uppercase">
            Connect with Precision
          </span>
          <h1 className="font-display text-5xl font-bold tracking-tight text-on-background mb-6 leading-[1.1]">
            Secure Your Intelligence Architecture
          </h1>
          <p className="text-lg text-on-surface-variant">
            Engage with our senior strategy team to redefine your enterprise
            digital landscape through ethereal precision and data-driven
            foresight.
          </p>
        </section>

        {/* Content */}
        <section className="max-w-7xl mx-auto px-8 pb-20">
          <Reveal stagger className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Left column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="frosted-glass light-leak-border p-10 rounded-xl relative overflow-hidden group">
                <div className="absolute -right-20 -top-20 w-64 h-64 silk-gradient opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity" />
                <h3 className="font-display text-2xl font-semibold mb-6 relative z-10">
                  Global Intelligence Hubs
                </h3>
                <div className="space-y-6 relative z-10">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-md text-primary">
                      <Icon name="location_on" />
                    </div>
                    <div>
                      <p className="font-display font-bold">London Strategy Lab</p>
                      <p className="text-sm text-on-surface-variant">
                        42 Ethereal Plaza, Mayfair
                        <br />
                        United Kingdom
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-md text-primary">
                      <Icon name="mail" />
                    </div>
                    <div>
                      <p className="font-display font-bold">Digital Correspondence</p>
                      <p className="text-sm text-on-surface-variant">
                        intelligence@oc-intel.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-md text-primary">
                      <Icon name="call" />
                    </div>
                    <div>
                      <p className="font-display font-bold">Consultation Line</p>
                      <p className="text-sm text-on-surface-variant">
                        +44 (0) 20 7946 0123
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-10 pt-6 border-t border-outline-variant/40 relative z-10">
                  <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-4">
                    Global Reach
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["NEW YORK", "SINGAPORE", "ZURICH"].map((city) => (
                      <span
                        key={city}
                        className="px-3 py-1.5 bg-surface-container rounded-full text-xs font-semibold tracking-wide"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl aspect-video shadow-2xl shadow-primary/10 overflow-hidden relative">
                <AbstractVisual className="w-full h-full" variant="city" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-primary/80 backdrop-blur-md text-white rounded-full text-xs font-semibold uppercase tracking-wide">
                  London HQ
                </div>
              </div>
            </div>

            {/* Right column / form */}
            <div className="lg:col-span-7">
              <div className="frosted-glass light-leak-border p-10 rounded-xl">
                <h2 className="font-display text-[32px] leading-[1.3] font-semibold tracking-tight mb-4">Inquiry Portal</h2>
                <p className="text-base text-on-surface-variant mb-10">
                  Provide your corporate details to initiate the consultation
                  sequence.
                </p>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="Full Name" id="name">
                      <input
                        id="name"
                        type="text"
                        placeholder="Arthur Sterling"
                        className="glass-input"
                      />
                    </Field>
                    <Field label="Corporate Email" id="email">
                      <input
                        id="email"
                        type="email"
                        placeholder="a.sterling@enterprise.com"
                        className="glass-input"
                      />
                    </Field>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="Organization" id="org">
                      <input
                        id="org"
                        type="text"
                        placeholder="Global Systems Inc."
                        className="glass-input"
                      />
                    </Field>
                    <Field label="Industry" id="industry">
                      <select id="industry" className="glass-input appearance-none">
                        {industries.map((i) => (
                          <option key={i}>{i}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-4 block">
                      Consultation Scope
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {scopes.map((scope, idx) => (
                        <label key={scope} className="cursor-pointer">
                          <input
                            type="radio"
                            name="scope"
                            defaultChecked={idx === 2}
                            className="peer sr-only"
                          />
                          <span className="px-5 py-2.5 rounded-full border border-outline-variant text-sm font-display font-semibold inline-block transition-colors peer-checked:bg-primary-fixed peer-checked:border-primary peer-checked:text-primary">
                            {scope}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <Field label="Message" id="message">
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Briefly describe your intelligence objectives..."
                      className="glass-input resize-none"
                    />
                  </Field>
                  <button
                    type="submit"
                    className="w-full silk-gradient text-white py-4 rounded-xl font-display font-bold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.99] transition-all"
                  >
                    Request Exclusive Consultation
                    <Icon name="arrow_forward" />
                  </button>
                  <p className="text-sm text-on-surface-variant italic text-center">
                    Our protocol ensures a response within 4 hours of submission.
                  </p>
                </form>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
      <style>{`
        .glass-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-bottom: 1px solid rgba(70, 72, 212, 0.3);
          padding: 12px 16px;
          border-radius: 12px;
          font-family: var(--font-inter), sans-serif;
          font-size: 16px;
          color: var(--color-on-background);
          transition: all 0.3s ease;
          outline: none;
        }
        .glass-input::placeholder {
          color: var(--color-on-surface-variant);
          opacity: 0.6;
        }
        .glass-input:focus {
          background: rgba(255, 255, 255, 0.85);
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(70, 72, 212, 0.1);
        }
      `}</style>
    </>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-2 block"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
