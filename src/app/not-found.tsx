import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="on-dark relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#0D0C14] px-6 pt-28 pb-20">
      <div className="relative z-10 mx-auto max-w-2xl border border-[#F5F1E8]/14 bg-[#15141F] p-10 text-center sm:p-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2B842]">
          Error 404 • Page Not Found
        </p>

        <p className="mt-6 font-[family-name:var(--font-display)] text-7xl font-bold tracking-tight text-[#F5F1E8] sm:text-8xl">
          404
        </p>

        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F5F1E8] sm:text-4xl">
          This frame didn&apos;t make the{" "}
          <span className="font-semibold italic text-[#E2B842]">
            final cut.
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#A8A399] sm:text-base">
          The page you&apos;re looking for may have moved, been archived, or
          never existed. Let&apos;s bring you back to the main site.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="cta-wipe inline-flex items-center gap-2 rounded-[2px] bg-[#E2B842] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171715] transition-colors [--cta-wipe-bg:#F5F1E8]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-[#F5F1E8]/25 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F1E8] transition-colors hover:border-[#E2B842] hover:text-[#E2B842]"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
