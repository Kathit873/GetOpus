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
    <section className="on-dark relative border-t border-[#F5F1E8]/12 bg-[#0D0C14] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="scale">
          <div className="border border-[#F5F1E8]/16 bg-[#15141F] px-8 py-16 text-center sm:px-14 sm:py-24">
            <div className="mx-auto max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E2B842]">
                Start Your Brief
              </p>

              <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.05] tracking-tight text-[#F5F1E8] sm:text-5xl lg:text-6xl">
                {headline}{" "}
                <span className="block font-semibold italic text-[#E2B842]">
                  {accentWord}
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A8A399] sm:text-lg">
                {description}
              </p>

              <div className="mt-10 flex justify-center">
                <Link
                  href="/contact"
                  className="cta-wipe inline-flex items-center gap-3 rounded-[2px] bg-[#E2B842] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715] transition-colors duration-300 [--cta-wipe-bg:#F5F1E8]"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
