import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MARQUEE_PHRASES, SITE_CONFIG } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { DrawRule, WordReveal } from "@/components/MotionPrimitives";

const SECONDARY_MARQUEE = [
  "ONE POINT OF CONTACT",
  "TALENT MATCHING",
  "MANAGED WORKFLOW",
  "QUALITY CHECKED",
  "ON-TIME DELIVERY",
];

export function IntroMarqueeSection() {
  const repeatedPhrases = [
    ...MARQUEE_PHRASES,
    ...MARQUEE_PHRASES,
    ...MARQUEE_PHRASES,
  ];
  const repeatedSecondary = [
    ...SECONDARY_MARQUEE,
    ...SECONDARY_MARQUEE,
    ...SECONDARY_MARQUEE,
  ];

  return (
    <section className="on-light relative z-10 overflow-hidden border-t border-[var(--rule-light)] bg-[var(--bg-cream)] pt-24 pb-20 text-[var(--ink-dark)] transition-colors duration-300 lg:pt-28 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
                About GetOpus
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.08] tracking-tight text-[var(--ink-dark)] sm:text-4xl lg:text-[3.1rem]">
                <WordReveal
                  text="Getting creative work done shouldn't be complicated."
                  highlightWords={["complicated."]}
                  highlightClassName="font-semibold italic text-[var(--accent-terracotta)]"
                />
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                Businesses often spend hours searching for video editors and
                designers, managing scattered chats, and chasing deadlines.
                GetOpus replaces that friction with one managed creative partner—
                {SITE_CONFIG.corePromise.toLowerCase()}
              </p>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="editorial-link gap-2 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-dark)] transition-colors hover:text-[var(--accent-terracotta)]"
                >
                  <span>Read Our Story &amp; Model</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <DrawRule tone="light" className="mt-14" />
      </div>

      {/* Dual Counter-Scrolling Editorial Marquee */}
      <div className="marquee-wrapper relative mt-8 border-b border-[var(--rule-light)] bg-[var(--bg-cream-deep)]/75">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[var(--bg-cream)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[var(--bg-cream)] to-transparent" />

        {/* Track 1 — Forward */}
        <div className="py-5">
          <div className="animate-opus-marquee items-center">
            {repeatedPhrases.map((phrase, idx) => (
              <div
                key={`${phrase}-${idx}`}
                className="flex items-center gap-8 px-4 sm:gap-12 sm:px-6"
              >
                <span
                  className={`font-[family-name:var(--font-display)] text-xl font-bold tracking-[0.08em] sm:text-3xl ${
                    idx % 2 === 0 ? "text-[var(--ink-dark)]" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {phrase}
                </span>
                <span
                  aria-hidden="true"
                  className="text-sm font-bold text-[var(--accent-terracotta)]"
                >
                  /
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Track 2 — Reverse Subtle Strip */}
        <div className="border-t border-[var(--rule-light)] bg-[var(--bg-cream)]/60 py-2.5">
          <div className="animate-opus-marquee-reverse items-center">
            {repeatedSecondary.map((phrase, idx) => (
              <div
                key={`sec-${phrase}-${idx}`}
                className="flex items-center gap-6 px-4 sm:px-6"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                  {phrase}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-[var(--accent-terracotta)]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
