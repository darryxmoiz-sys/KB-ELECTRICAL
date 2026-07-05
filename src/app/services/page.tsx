import type { Metadata } from "next";
import Link from "next/link";
import { PlugZap, FileCheck2, ShieldCheck, Building2, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "EV car charger installation, landlord EICR certificates, testing & inspection, and domestic & commercial electrical work across Clanfield, Havant and Waterlooville.",
};

const SERVICES = [
  {
    icon: PlugZap,
    title: "OLEV Smart EV Car Charging",
    featured: true,
    desc: "Government-scheme approved EV charger installations for homes and businesses across Hampshire. We handle the full process — site survey, load calculation, OLEV/OZEV grant paperwork, and a fully certified install using smart chargers that integrate with solar, off-peak tariffs, and app-based monitoring. Whether it's your first home charger or a multi-bay commercial installation, it's fitted by engineers who charge their own vans with the same kit.",
    points: ["OLEV/OZEV grant assistance", "Smart, app-connected chargers", "Domestic & commercial bays"],
  },
  {
    icon: FileCheck2,
    title: "Landlord Services & EICR",
    desc: "Every rented property in England needs a valid Electrical Installation Condition Report, and we make sure yours never lapses. We inspect the full installation against BS 7671 standards, flag anything that needs attention in plain English, and issue your certificate the same day wherever possible — so your property stays lettable and you stay compliant.",
    points: ["Full EICR certification", "Same-day reporting where possible", "Remedial work quoted on the spot"],
  },
  {
    icon: ShieldCheck,
    title: "Testing & Inspection",
    desc: "Regular periodic testing catches faults before they become expensive or dangerous. We carry out full installation testing and PAT testing for offices, shops, landlords and homeowners, with clear pass/fail reporting and no scare-tactic upselling — just an honest assessment of what's safe and what needs attention.",
    points: ["Periodic installation testing", "PAT testing for appliances", "Clear, jargon-free reports"],
  },
  {
    icon: Building2,
    title: "Domestic & Commercial Installations",
    desc: "From a single extra socket to a full consumer unit upgrade or rewire, we cover the complete range of domestic and commercial electrical work. Lighting design, kitchen and bathroom circuits, office fit-outs, fault-finding — every job is carried out to 18th Edition standard and certified on completion.",
    points: ["Full and partial rewires", "Consumer unit upgrades", "Lighting, sockets & fault-finding"],
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-black">
      {/* Page header */}
      <section className="relative overflow-hidden border-b border-zinc-900">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(249,115,22,0.14), transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 pt-20 pb-16 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[.25em] text-orange-500">
            Our Services
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-white mt-3 tracking-tight">
            Every Job, Done Properly.
          </h1>
          <p className="text-zinc-400 mt-5 max-w-xl mx-auto leading-relaxed">
            18th Edition qualified, fully insured, and covering everything from EV
            charging to full rewires across Clanfield, Havant and Waterlooville.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-8">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className={`rounded-xl p-8 bg-zinc-950 flex flex-col ${
                s.featured
                  ? "border-4 border-orange-500 shadow-[0_0_60px_-15px_rgba(249,115,22,0.5)]"
                  : "border border-zinc-800"
              }`}
            >
              <div className="w-14 h-14 rounded-lg bg-orange-500/10 border border-orange-500/40 flex items-center justify-center mb-6">
                <s.icon className="w-7 h-7 text-orange-500" />
              </div>
              {s.featured && (
                <span className="inline-block font-mono text-[10px] uppercase tracking-[.2em] text-orange-400 mb-2 w-fit">
                  Featured Service
                </span>
              )}
              <h2 className="font-display text-2xl text-white mb-3 tracking-tight">{s.title}</h2>
              <p className="text-zinc-400 leading-relaxed mb-6">{s.desc}</p>
              <ul className="mt-auto space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-zinc-900 bg-zinc-950 py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-3xl text-white mb-6 tracking-tight">
            Not sure which service you need?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2.5 bg-orange-500 hover:bg-orange-400 text-white font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-md transition-all hover:shadow-[0_0_35px_rgba(249,115,22,0.5)]"
          >
            Ask KB Electrics <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
