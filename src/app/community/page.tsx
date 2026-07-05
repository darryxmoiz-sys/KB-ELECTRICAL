import type { Metadata } from "next";
import Link from "next/link";
import { Trophy, Users, MapPin, ArrowRight, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "Community & About",
  description:
    "KB Electrics is a family-run electrical business based in Clanfield, Hampshire, and proud kit sponsors of the Havant & Waterlooville Ladies' Walking Football Team.",
};

const VALUES = [
  {
    icon: Users,
    title: "Family Run",
    desc: "No call centres, no subcontracted strangers. You deal with the same familiar faces from quote to completion.",
  },
  {
    icon: MapPin,
    title: "Hampshire Rooted",
    desc: "Based in Clanfield and working across Havant and Waterlooville — this is our home patch, not just a service area.",
  },
  {
    icon: HeartHandshake,
    title: "Community First",
    desc: "We back local teams and causes because a business is only as strong as the community that supports it.",
  },
];

export default function CommunityPage() {
  return (
    <main className="bg-black">
      {/* Header */}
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
            Community &amp; About
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-white mt-3 tracking-tight">
            Powering Hampshire, One Street at a Time.
          </h1>
          <p className="text-zinc-400 mt-5 max-w-xl mx-auto leading-relaxed">
            A family-run electrical business built on turning up, doing it right, and
            sticking around in the community we grew up in.
          </p>
        </div>
      </section>

      {/* Sponsorship feature */}
      <section className="py-20 sm:py-24 border-b border-zinc-900">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-14 items-center">
          <div className="relative aspect-[4/3] rounded-xl border-4 border-orange-500 overflow-hidden shadow-[0_0_60px_-10px_rgba(249,115,22,0.5)] order-2 md:order-1">
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black grayscale flex items-center justify-center">
              <div className="text-center px-6">
                <Trophy className="w-10 h-10 text-zinc-500 mx-auto mb-3" strokeWidth={1.25} />
                <p className="font-display text-zinc-400 tracking-wide text-sm uppercase">
                  Havant &amp; Waterlooville
                  <br />
                  Ladies&rsquo; Walking Football
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 inset-x-0 h-1.5 bg-orange-500" />
          </div>

          <div className="order-1 md:order-2">
            <span className="font-mono text-[11px] uppercase tracking-[.25em] text-orange-500">
              Official Kit Sponsor
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-white mt-3 mb-6 tracking-tight leading-tight">
              Official Kit Sponsors of the Havant &amp; Waterlooville Ladies&rsquo;
              Walking Football Team.
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-4">
              When the team needed a new kit, it was an easy decision. Walking football
              has brought together women across Havant and Waterlooville who might never
              have played a team sport otherwise, and that&rsquo;s exactly the kind of
              local energy we want our name attached to.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              It&rsquo;s a small thing next to rewiring a house, but it says something
              about who we are: a business that&rsquo;s invested in this area beyond the
              jobs on the van.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 sm:py-24 border-b border-zinc-900 bg-zinc-950">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[.25em] text-orange-500">
            Our Story
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-white mt-3 mb-6 tracking-tight">
            Built on Trust, Not Just Tools.
          </h2>
          <p className="text-zinc-400 leading-relaxed mb-4">
            KB Electrics started the way most good tradespeople do — word of mouth, one
            job at a time, and a reputation for turning up when we say we will. We&rsquo;re
            18th Edition qualified, fully certified and insured, but the thing customers
            mention most isn&rsquo;t the paperwork — it&rsquo;s that we answer the phone
            and explain things properly.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            As a family-run firm, every job carries our name on it. That keeps us honest
            about pricing, careful with people&rsquo;s homes, and invested in Clanfield,
            Havant and Waterlooville for the long run.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="rounded-xl border border-zinc-800 bg-zinc-950 p-7 hover:border-orange-500/50 transition-colors duration-300"
              >
                <div className="w-11 h-11 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center mb-5">
                  <v.icon className="w-5 h-5 text-orange-500" />
                </div>
                <h3 className="font-display text-lg text-white mb-2 tracking-tight">{v.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-zinc-900 bg-zinc-950 py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-3xl text-white mb-6 tracking-tight">
            Want to work with a local team?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2.5 bg-orange-500 hover:bg-orange-400 text-white font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-md transition-all hover:shadow-[0_0_35px_rgba(249,115,22,0.5)]"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
