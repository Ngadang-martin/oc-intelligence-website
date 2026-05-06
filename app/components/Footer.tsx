import Link from "next/link";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="w-full mt-auto py-16 bg-surface-container-low/60 backdrop-blur-md border-t border-outline-variant/40">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 font-display text-sm leading-relaxed">
        <div>
          <span className="text-lg font-bold text-on-background mb-4 block">
            OC-Intelligence
          </span>
          <p className="text-on-surface-variant mb-6">
            Engineering ethereal precision for the world&apos;s most complex digital
            challenges.
          </p>
          <div className="flex gap-4 text-on-surface-variant">
            <Icon name="public" className="hover:text-primary cursor-pointer transition-colors" />
            <Icon name="hub" className="hover:text-primary cursor-pointer transition-colors" />
            <Icon name="terminal" className="hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>
        <div>
          <h4 className="font-bold text-on-background mb-6">Services</h4>
          <ul className="space-y-4">
            <li>
              <Link href="/services" className="text-on-surface-variant hover:text-primary transition-all underline-offset-4 hover:underline">
                AI Development
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-on-surface-variant hover:text-primary transition-all underline-offset-4 hover:underline">
                IoT Solutions
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-on-surface-variant hover:text-primary transition-all underline-offset-4 hover:underline">
                Software Systems
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-on-background mb-6">Company</h4>
          <ul className="space-y-4">
            <li>
              <Link href="/about" className="text-on-surface-variant hover:text-primary transition-all underline-offset-4 hover:underline">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/case-studies" className="text-on-surface-variant hover:text-primary transition-all underline-offset-4 hover:underline">
                Case Studies
              </Link>
            </li>
            <li>
              <Link href="/careers" className="text-on-surface-variant hover:text-primary transition-all underline-offset-4 hover:underline">
                Careers
              </Link>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-all underline-offset-4 hover:underline">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <div>
          Principal<h4 className="font-bold text-on-background mb-6">Legal</h4>
          <ul className="space-y-4">
            <li>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-all underline-offset-4 hover:underline">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-all underline-offset-4 hover:underline">
                Terms of Service
              </a>
            </li>
          </ul>
          <p className="mt-8 text-outline text-xs">
            © 2026 OC-Intelligence. Ethernal Precision in Digital Intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
}
