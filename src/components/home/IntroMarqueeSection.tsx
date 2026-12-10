import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MARQUEE_PHRASES, SITE_CONFIG } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export function IntroMarqueeSection() {
  const repeatedPhrases = [
    ...MARQUEE_PHRASES,
    ...MARQUEE_PHRASES,
    ...MARQUEE_PHRASES,
  ];

  return (
    <section className="on-light relative overflow-hidden border-t border-[#171715]/15 bg-[#EFE5D6] pt-24 pb-20 text-[#171715] lg:pt-28 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#AD4A3B]">
                About GetOpus
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.08] tracking-tight text-[#171715] sm:text-4xl lg:text-[3.1rem]">
                Getting creative work done shouldn&apos;t be{" "}
                <span className="font-semibold italic text-[#AD4A3B]">
                  complicated.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-[#5C574F] sm:text-lg">
                Businesses often spend hours searching for video editors and
                designers, managing scattered chats, and chasing deadlines.
                GetOpus replaces that friction with one managed creative partner—
                {SITE_CONFIG.corePromise.toLowerCase()}
              </p>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border-b border-[#171715]/35 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715] transition-colors hover:border-[#AD4A3B] hover:text-[#AD4A3B]"
                >
                  <span>Read Our Story &amp; Model</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Tactile Hairline Editorial Marquee */}
      <div className="marquee-wrapper relative mt-16 border-y border-[#171715]/18 bg-[#E4D7C3]/75 py-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#EFE5D6] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#EFE5D6] to-transparent" />

        <div className="animate-opus-marquee items-center">
          {repeatedPhrases.map((phrase, idx) => (
            <div
              key={`${phrase}-${idx}`}
              className="flex items-center gap-8 px-4 sm:gap-12 sm:px-6"
            >
              <span
                className={`font-[family-name:var(--font-display)] text-xl font-bold tracking-[0.08em] sm:text-3xl ${
                  idx % 2 === 0 ? "text-[#171715]" : "text-[#5C574F]"
                }`}
              >
                {phrase}
              </span>
              <span aria-hidden="true" className="text-sm text-[#AD4A3B]">
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
