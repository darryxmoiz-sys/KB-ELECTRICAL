import Link from "next/link";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/community", label: "Community" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-900 pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
        <div>
          <div className="flex items-baseline gap-1 font-display mb-4">
            <span className="text-orange-500 text-xl font-bold">KB</span>
            <span className="text-white text-xl font-medium">ELECTRICS</span>
          </div>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Family-run electrical &amp; EV charging specialists, proudly based in
            Hampshire.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.2em] text-zinc-500 mb-4">
            Quick Links
          </p>
          <ul className="flex flex-col gap-2.5">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-zinc-400 hover:text-orange-400 transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.2em] text-zinc-500 mb-4">
            Contact
          </p>
          <a
            href="tel:+447809211836"
            className="flex items-center gap-2 text-white font-medium mb-3 hover:text-orange-400 transition-colors"
          >
            <Phone className="w-4 h-4 text-orange-500 shrink-0" /> +44 7809 211836
          </a>
          <a
            href="mailto:info@kbelectrics.co.uk"
            className="flex items-center gap-2 text-orange-500 font-medium hover:text-orange-400 transition-colors"
          >
            <Mail className="w-4 h-4 shrink-0" /> info@kbelectrics.co.uk
          </a>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.2em] text-zinc-500 mb-4">
            Based At
          </p>
          <div className="flex items-start gap-2 text-zinc-400 text-sm leading-relaxed">
            <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
            Henwood Grove, Clanfield, Hampshire
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-xs mt-4">
            <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" /> 18th Edition
            Qualified &amp; Insured
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 border-t border-zinc-900 text-xs text-zinc-600 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>&copy; {new Date().getFullYear()} KB Electrics. All rights reserved.</p>
        <p>Serving Clanfield, Havant, Waterlooville &amp; surrounding Hampshire.</p>
      </div>
    </footer>
  );
}
