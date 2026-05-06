import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
];

type NavProps = { active?: string };

export default function Nav({ active }: NavProps) {
  return (
    <nav className="sticky top-0 w-full z-50 bg-white/70 backdrop-blur-2xl border-b border-white/40 shadow-[0_8px_32px_0_rgba(99,102,241,0.05)] h-20">
      <div className="max-w-7xl mx-auto px-8 h-full flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold tracking-tighter text-on-background font-display"
        >
          OC-Intelligence
        </Link>
        <div className="hidden md:flex items-center font-display font-medium tracking-tight">
          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive
                    ? "text-primary border-b-2 border-primary pb-1 mx-4"
                    : "text-on-surface-variant hover:text-primary transition-colors duration-300 mx-4"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <Link
          href="/contact"
          className="active:scale-95 transition-transform silk-gradient text-white px-6 py-2.5 rounded-full font-display font-semibold text-sm shadow-lg shadow-indigo-500/20 inline-block"
        >
          Get Consultation
        </Link>
      </div>
    </nav>
  );
}
