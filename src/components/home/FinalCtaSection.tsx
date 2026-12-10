import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface FinalCtaSectionProps {
  headline?: string;
  accentWord?: string;
  description?: string;
  ctaLabel?: string;
}

export function FinalCtaSection({
  headline = "Have a project",
  accentWord = "in mind?",
  description = "Looking for someone to handle your video editing or design requirements? Tell us what you need, and let's see how GetOpus can help. Let's get your creative work started.",
  ctaLabel = "Get a Quote",
}: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden border-t border-[#786BFF]/15 bg-[#11102B] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#786BFF]/30 bg-gradient-to-br from-[#191747] via-[#11102B] to-[#0B0A1F] px-8 py-16 text-center shadow-[0_32px_100px_rgba(81,70,229,0.22)] sm:px-14 sm:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[560px] -translate-x-1/2 rounded-full bg-[#5146E5]/30 blur-[120px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#786BFF]/20 blur-[110px]"
            />

            <div className="relative z-10 mx-auto max-w-3xl">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[#786BFF]">
                Start Your Brief
              </p>

              <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.05] tracking-tight text-[#F7F7FF] sm:text-5xl lg:text-6xl">
                {headline}{" "}
                <span className="block font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                  {accentWord}
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A6A5C4] sm:text-lg">
                {description}
              </p>

              <div className="mt-10 flex justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#5146E5] px-8 py-4 text-base font-semibold text-[#F7F7FF] shadow-[0_0_40px_rgba(81,70,229,0.5)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#786BFF] hover:shadow-[0_0_52px_rgba(120,107,255,0.65)]"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
