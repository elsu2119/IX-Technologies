"use client";
import Link from "next/link";

import { useState } from "react";

export default function ContactSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showMoreInfo, setShowMoreInfo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };
  <Link href="contact us" className="text-[#dc3535] hover:text-[#ef4444]">
    Contact Us
  </Link>

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20 md:px-10">
      <div className="relative overflow-hidden rounded-lg border border-[#7f1d1d]/35 bg-[#141416] shadow-2xl">
        {/* Diagonal Dark-Red vs Charcoal Split */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#240b0b]/75 via-[#141416] to-[#141416]"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Crimson-Outlined Pixel Square Mosaic */}
          <div
            aria-hidden="true"
            className="relative flex min-h-[260px] items-end justify-start overflow-hidden p-4 sm:p-6 lg:col-span-6 lg:min-h-[430px]"
          >
            <div className="grid grid-cols-8 gap-0">
              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />

              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />

              <div className="h-11 w-11 border border-[#7f1d1d]/40 bg-[#2b0909]/40" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />

              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/40 bg-[#2b0909]/40" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />

              <div className="h-11 w-11" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11" />

              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11 border border-[#7f1d1d]/45 bg-[#2b0909]/50" />
              <div className="h-11 w-11" />
            </div>
          </div>

          {/* Right: Consultation Copy + Borderless READ MORE + Form */}
          <div className="flex flex-col justify-center px-8 py-12 sm:px-12 lg:col-span-6">
            <span className="mb-3 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.25em] text-[#dc3535]">
              TAKE YOUR CHANCE
            </span>

            <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-black uppercase leading-[1.08] tracking-wide text-white sm:text-4xl md:text-[42px]">
              GET A FREE
              <span className="block">CONSULTATION</span>
            </h2>

            <p className="mt-5 max-w-md text-xs leading-relaxed text-zinc-300 sm:text-sm">
              Our expert team is ready to provide you with insights and
              strategies to elevate your brand. We offer a comprehensive analysis
              of your current digital presence and a roadmap to achieving your
              project goals through innovation and expertise.
            </p>

            {showMoreInfo && (
              <div className="mt-4 max-w-md space-y-2 rounded border border-white/[0.06] bg-white/[0.02] p-4 text-xs leading-relaxed text-zinc-300">
                <p>
                  <strong className="text-white">What you get:</strong> Digital
                  presence &amp; UX audit, recommended tech stack, phased
                  roadmap, and realistic timeline/budget estimates.
                </p>
                <p className="text-zinc-400">
                  Adama Head Office · ixsolutions01@gmail.com
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowMoreInfo((prev) => !prev)}
              className="mt-4 inline-flex w-fit cursor-pointer items-center gap-2.5 bg-transparent p-0 font-[family-name:var(--font-montserrat)] text-xs font-extrabold uppercase tracking-[0.2em] text-[#dc3535] transition hover:text-[#ef4444]"
            >
              {showMoreInfo ? "SHOW LESS" : "READ MORE"}
            </button>

            <form
              onSubmit={handleSubmit}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-stretch"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Send Email"
                aria-label="Send Email"
                className="h-13 flex-1 rounded border border-white/10 bg-[#1e1e22] px-4 text-xs text-white placeholder-zinc-400 outline-none transition focus:border-[#dc3535]"
              />

              <button
                type="submit"
                className="btn-red-glow flex h-13 cursor-pointer items-center justify-center rounded px-6 text-center font-[family-name:var(--font-montserrat)] text-[11px] font-extrabold uppercase leading-tight tracking-[0.16em] text-white sm:w-32"
              >
                LET&apos;S DO
                <br />
                IT
              </button>
            </form>

            {submitted && (
              <p className="mt-3 text-xs font-medium text-emerald-400">
                Request sent! Our team will contact you shortly.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}