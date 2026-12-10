import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/config/site";
import { Reveal } from "@/components/Reveal";

function ServiceVisualAccent({ type }: { type: ServiceItem["accentType"] }) {
  if (type === "timeline") {
    return (
      <div
        aria-hidden="true"
        className="flex h-16 flex-col justify-center gap-2 rounded-xl border border-[#786BFF]/15 bg-[#0B0A1F]/80 px-4 py-3"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-16 rounded-sm bg-[#5146E5]" />
          <span className="h-2.5 w-24 rounded-sm bg-[#786BFF]/70 transition-all duration-500 group-hover:w-28" />
          <span className="h-2.5 flex-1 rounded-sm bg-[#191747]" />
          <span className="ml-2 font-[family-name:var(--font-mono)] text-[10px] text-[#786BFF]">
            16:9
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-10 rounded-sm bg-[#191747]" />
          <span className="h-2 w-28 rounded-sm bg-[#5146E5]/45" />
          <span className="h-2 w-14 rounded-sm bg-[#786BFF]/50" />
        </div>
      </div>
    );
  }

  if (type === "waveform") {
    const heights = [30, 62, 92, 48, 84, 36, 98, 56, 72, 40, 88, 52];
    return (
      <div
        aria-hidden="true"
        className="flex h-16 items-end gap-1.5 rounded-xl border border-[#786BFF]/15 bg-[#0B0A1F]/80 px-4 py-3"
      >
        {heights.map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}%` }}
            className={`w-1.5 rounded-full transition-all duration-500 group-hover:scale-y-110 ${
              i % 3 === 0 ? "bg-[#786BFF]" : "bg-[#5146E5]/55"
            }`}
          />
        ))}
        <span className="ml-auto font-[family-name:var(--font-mono)] text-[10px] text-[#786BFF]">
          9:16 REELS
        </span>
      </div>
    );
  }

  if (type === "carousel") {
    return (
      <div
        aria-hidden="true"
        className="flex h-16 items-center justify-between gap-2 rounded-xl border border-[#786BFF]/15 bg-[#0B0A1F]/80 px-4"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-9 w-7 rounded border border-[#786BFF]/70 bg-[#5146E5]/30 transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="h-9 w-7 rounded border border-[#786BFF]/40 bg-[#191747]/90" />
          <span className="h-9 w-7 rounded border border-[#786BFF]/25 bg-[#191747]/50" />
          <span className="h-9 w-7 rounded border border-[#786BFF]/15 bg-[#191747]/30" />
        </div>
        <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#A6A5C4]">
          SLIDES
        </span>
      </div>
    );
  }

  if (type === "stories") {
    return (
      <div
        aria-hidden="true"
        className="flex h-16 flex-col justify-between rounded-xl border border-[#786BFF]/15 bg-[#0B0A1F]/80 px-4 py-3"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-1 flex-1 rounded-full bg-[#786BFF]" />
          <span className="h-1 flex-1 rounded-full bg-[#5146E5]/60" />
          <span className="h-1 flex-1 rounded-full bg-[#191747]" />
          <span className="h-1 flex-1 rounded-full bg-[#191747]" />
        </div>
        <div className="flex items-center justify-between">
          <span className="h-2 w-24 rounded-full bg-[#F7F7FF]/55" />
          <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#786BFF]">
            9:16 STORY
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-16 items-center justify-between gap-2 rounded-xl border border-[#786BFF]/15 bg-[#0B0A1F]/80 px-4"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#786BFF]/45 bg-[#191747]">
          <span className="h-3.5 w-3.5 rotate-45 border border-[#786BFF]" />
        </span>
        <div className="space-y-1.5">
          <span className="block h-1.5 w-20 rounded-full bg-[#F7F7FF]/65" />
          <span className="block h-1.5 w-12 rounded-full bg-[#786BFF]/50" />
        </div>
      </div>
      <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#A6A5C4]">
        1:1 / 4:5
      </span>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="relative bg-[#0B0A1F] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#786BFF]/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
                Services
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F7F7FF] sm:text-4xl lg:text-5xl">
                Social &amp; digital content{" "}
                <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                  done right.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A6A5C4] sm:text-base">
              Focused creative services businesses and agencies regularly need—
              fulfilled reliably through our vetted creative network.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const isTopRow = index < 2;
            return (
              <Reveal
                key={service.id}
                delay={index * 70}
                className={isTopRow ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#786BFF]/18 bg-gradient-to-b from-[#11102B] to-[#0B0A1F] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#786BFF]/50 hover:shadow-[0_24px_70px_rgba(81,70,229,0.18)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#5146E5]/0 blur-2xl transition-all duration-500 group-hover:bg-[#5146E5]/20"
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-[#786BFF]">
                        {service.number}
                      </span>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        aria-label={`Request quote for ${service.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#786BFF]/20 bg-[#191747]/50 text-[#A6A5C4] transition-all duration-300 group-hover:border-[#786BFF] group-hover:bg-[#5146E5] group-hover:text-[#F7F7FF]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>

                    <div className="mt-5">
                      <ServiceVisualAccent type={service.accentType} />
                    </div>

                    <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold text-[#F7F7FF] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[#786BFF]">
                      {service.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#A6A5C4]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2 border-t border-[#786BFF]/12 pt-5">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#786BFF]/20 bg-[#191747]/55 px-3 py-1 text-xs font-medium text-[#F7F7FF]/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
