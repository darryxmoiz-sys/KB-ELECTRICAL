"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Users,
  BadgeCheck,
  PlugZap,
  FileCheck2,
  Building2,
  Trophy,
} from "lucide-react";

const HERO_BADGES = [
  { icon: BadgeCheck, text: "18th Edition Certified" },
  { icon: ShieldCheck, text: "Fully Insured" },
  { icon: Users, text: "Family Operated" },
];

const SERVICE_PREVIEWS = [
  {
    icon: PlugZap,
    title: "EV Car Charging",
    desc: "OLEV-approved smart charger installs for home and business.",
    featured: true,
  },
  {
    icon: FileCheck2,
    title: "Landlord & EICR",
    desc: "Compliant certificates, turned around fast.",
  },
  {
    icon: Building2,
    title: "Domestic & Commercial",
    desc: "From a single socket to a full rewire.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export default function Home() {
  return (
    <main className="bg-black">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 15%, rgba(249,115,22,0.18), transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 grid-fade" aria-hidden="true" />

        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="relative max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-24 sm:pt-36 sm:pb-32 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.25em] text-orange-400 border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 rounded-full mb-8"
          >
            Clanfield · Havant · Waterlooville
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-white mb-6"
          >
            Hampshire&rsquo;s Premium, Family-Run{" "}
            <span className="text-orange-500">Electrical &amp; EV Specialists.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            18th Edition qualified experts keeping Clanfield, Havant, and Waterlooville
            powered safely. From EV chargers to landlord certifications.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-orange-500 hover:bg-orange-400 text-white font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-md transition-all hover:shadow-[0_0_35px_rgba(249,115,22,0.5)]"
            >
              Get a Fast Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-white/30 hover:border-white text-white font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-md transition-colors"
            >
              View Services
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-3">
            {HERO_BADGES.map((b) => (
              <div
                key={b.text}
                className="flex items-center gap-2 border border-orange-500/40 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full bg-white/[0.03]"
              >
                <b.icon className="w-4 h-4 text-orange-500" />
                {b.text}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="relative bg-zinc-950 border-t border-zinc-900 py-24 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[.25em] text-orange-500">
                What we do
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-white mt-3 tracking-tight">
                Core Electrical Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold text-sm uppercase tracking-wider transition-colors"
            >
              View all services <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid sm:grid-cols-3 gap-6"
          >
            {SERVICE_PREVIEWS.map((s) => (
              <motion.div
                key={s.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className={`rounded-xl p-7 bg-zinc-950 transition-colors duration-300 ${
                  s.featured
                    ? "border-2 border-orange-500 shadow-[0_0_45px_-15px_rgba(249,115,22,0.5)]"
                    : "border border-zinc-800 hover:border-orange-500/50"
                }`}
              >
                <div className="w-11 h-11 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center mb-5">
                  <s.icon className="w-5 h-5 text-orange-500" />
                </div>
                <h3 className="font-display text-lg text-white mb-2 tracking-tight">{s.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* COMMUNITY PREVIEW */}
      <section className="relative bg-black border-t border-zinc-900 py-24 sm:py-28">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="max-w-4xl mx-auto px-5 sm:px-8 text-center"
        >
          <Trophy className="w-9 h-9 text-orange-500 mx-auto mb-5" strokeWidth={1.5} />
          <span className="font-mono text-[11px] uppercase tracking-[.25em] text-orange-500">
            The local connection
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-white mt-3 mb-5 tracking-tight leading-tight">
            Proud Sponsors of Havant &amp; Waterlooville Ladies&rsquo; Walking Football.
          </h2>
          <p className="text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-8">
            We&rsquo;re a Hampshire family business first. Supporting the people and
            teams that make this area what it is matters to us as much as the work we do.
          </p>
          <Link
            href="/community"
            className="inline-flex items-center gap-2 border border-orange-500/50 hover:border-orange-500 text-orange-400 hover:text-orange-300 font-semibold text-sm uppercase tracking-wider px-6 py-3 rounded-md transition-colors"
          >
            Our Story <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="relative bg-zinc-950 border-t border-zinc-900 py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="max-w-3xl mx-auto px-5 sm:px-8 text-center"
        >
          <h2 className="font-display text-2xl sm:text-3xl text-white mb-6 tracking-tight">
            Ready to get powered up?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2.5 bg-orange-500 hover:bg-orange-400 text-white font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-md transition-all hover:shadow-[0_0_35px_rgba(249,115,22,0.5)]"
          >
            Get a Fast Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
