"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/community", label: "Community" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-1 font-display tracking-wide">
          <span className="text-orange-500 text-2xl font-bold">KB</span>
          <span className="text-white text-2xl font-medium">ELECTRICS</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors ${
                  active ? "text-orange-500" : "text-zinc-300 hover:text-orange-400"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+447809211836"
            className="hidden sm:inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white text-sm font-semibold uppercase tracking-wider px-5 py-2.5 rounded-md transition-colors"
          >
            <Phone className="w-4 h-4" /> Call Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="md:hidden text-white p-2 -mr-2"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-zinc-900 bg-black"
          >
            <div className="px-5 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`py-3 text-base font-medium border-b border-zinc-900 last:border-none ${
                      active ? "text-orange-500" : "text-white"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <a
                href="tel:+447809211836"
                className="mt-4 inline-flex items-center justify-center gap-2 bg-orange-500 text-white text-sm font-semibold uppercase tracking-wider px-5 py-3.5 rounded-md"
              >
                <Phone className="w-4 h-4" /> Call +44 7809 211836
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
