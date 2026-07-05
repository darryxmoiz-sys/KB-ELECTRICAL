"use client";

import { useState, FormEvent } from "react";
import { Phone, MessageCircle, MapPin, Mail, CheckCircle2, Loader2, Send } from "lucide-react";

const SERVICE_OPTIONS = [
  "EV Car Charger Installation",
  "Landlord EICR Certificate",
  "Testing & Inspection / PAT Testing",
  "Domestic Electrical Work",
  "Commercial Electrical Work",
  "Something else",
];

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 900);
  }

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
            Get in Touch
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-white mt-3 tracking-tight">
            Let&rsquo;s Get You Powered Up.
          </h1>
          <p className="text-zinc-400 mt-5 max-w-xl mx-auto leading-relaxed">
            Call, WhatsApp, or fill in the form below — we get back to every enquiry the
            same or next working day.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid lg:grid-cols-5 gap-10">
          {/* Quick connect sidebar */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <a
              href="tel:+447809211836"
              className="flex items-center gap-4 bg-orange-500 hover:bg-orange-400 text-white rounded-xl px-6 py-5 transition-all hover:shadow-[0_0_35px_rgba(249,115,22,0.5)]"
            >
              <Phone className="w-6 h-6 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-wider font-mono opacity-80">Call Now</p>
                <p className="font-display text-lg tracking-tight">+44 7809 211836</p>
              </div>
            </a>

            <a
              href="https://wa.me/447809211836"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10 rounded-xl px-6 py-5 transition-colors"
            >
              <MessageCircle className="w-6 h-6 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-wider font-mono opacity-80">WhatsApp</p>
                <p className="font-display text-lg tracking-tight">Message Us Directly</p>
              </div>
            </a>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 px-6 py-5 mt-2">
              <div className="flex items-start gap-3 text-sm text-zinc-400 mb-4">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                Henwood Grove, Clanfield, Hampshire
              </div>
              <a
                href="mailto:info@kbelectrics.co.uk"
                className="flex items-center gap-3 text-sm text-orange-400 hover:text-orange-300 transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" /> info@kbelectrics.co.uk
              </a>
            </div>
          </div>

          {/* Form card */}
          <div className="lg:col-span-3 rounded-xl bg-zinc-950 border border-orange-500 overflow-hidden">
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center text-center py-20 px-6">
                <CheckCircle2 className="text-orange-500 w-14 h-14 mb-5" strokeWidth={1.5} />
                <h2 className="font-display text-2xl uppercase tracking-wide text-white mb-2">
                  Request received.
                </h2>
                <p className="text-zinc-400 max-w-sm">
                  A member of the KB Electrics team will call you back within one working
                  day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 sm:p-10 grid gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono uppercase tracking-[.15em] text-zinc-500 mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full bg-black border border-zinc-800 rounded-md px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="postcode" className="block text-xs font-mono uppercase tracking-[.15em] text-zinc-500 mb-2">
                      Postcode
                    </label>
                    <input
                      id="postcode"
                      name="postcode"
                      type="text"
                      required
                      placeholder="e.g. PO8"
                      className="w-full bg-black border border-zinc-800 rounded-md px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs font-mono uppercase tracking-[.15em] text-zinc-500 mb-2">
                    Service needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    defaultValue=""
                    className="w-full bg-black border border-zinc-800 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors appearance-none"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-[.15em] text-zinc-500 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us a little about the job"
                    className="w-full bg-black border border-zinc-800 rounded-md px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-2 inline-flex items-center justify-center gap-2.5 bg-orange-500 text-white font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-md transition-all duration-300 hover:shadow-[0_0_35px_rgba(249,115,22,0.55)] hover:bg-orange-400 disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      Request Priority Callback <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
