import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Compass,
  Eye,
  Search,
  X,
} from "lucide-react";
import { SITE_CONFIG, TARGET_CUSTOMERS } from "@/config/site";
import { ParallaxLayer, Reveal } from "@/components/Reveal";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how GetOpus helps businesses, brands, and agencies get video editing and graphic design work done through a single managed creative partner.",
};

const WHAT_WE_ARE = [
  "A single point of contact for businesses that need creative work.",
  "A managed service that coordinates creative professionals and project delivery.",
  "A flexible partner for one-time projects as well as ongoing creative requirements.",
];

const WHAT_WE_ARE_NOT = [
  "Not simply a directory where clients search for freelancers and manage them independently.",
  "Not a large self-service marketplace or complex software platform at the current stage.",
  "Not a promise of unlimited work or fixed turnaround regardless of project scope and capacity.",
];

export default function AboutPage() {
  return (
    <div className="bg-[#0B0A1F]">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="studio-grid pointer-events-none absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/3 top-16 h-96 w-[560px] -translate-x-1/2 rounded-full bg-[#5146E5]/18 blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="animate-page-enter max-w-4xl">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
              About GetOpus
            </p>
            <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.04] tracking-tight text-[#F7F7FF] sm:text-5xl lg:text-6xl">
              Getting creative work done shouldn&apos;t be{" "}
              <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                complicated.
              </span>
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-relaxed text-[#A6A5C4] sm:text-lg">
              Businesses often spend time finding video editors, designers and
              other creative professionals, managing communication and making sure
              everything is delivered on time. GetOpus makes this easier. We help
              businesses and marketing agencies get their creative work done by
              finding the right professionals and managing the entire process.
              From understanding your requirements to coordinating the work and
              delivering the final output, we take care of it.{" "}
              <span className="font-medium text-[#F7F7FF]">
                You tell us what you need. We take care of the rest.
              </span>
            </p>
          </div>

          {/* Studio Visual */}
          <ParallaxLayer speed={-0.03} className="mt-14">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#786BFF]/25 bg-[#11102B] p-3 shadow-[0_32px_90px_rgba(4,3,18,0.85)]">
              <div className="relative aspect-[16/8] overflow-hidden rounded-[1.4rem]">
                <Image
                  src="/images/about-studio.jpg"
                  alt="GetOpus dark indigo post-production and creative management workspace"
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A1F]/80 via-transparent to-[#0B0A1F]/25" />
                <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#786BFF]">
                      {SITE_CONFIG.tagline}
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#F7F7FF] sm:text-lg">
                      {SITE_CONFIG.corePromise}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#786BFF]/35 bg-[#0B0A1F]/75 px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[#A6A5C4] backdrop-blur-md">
                    BRIEF • MATCH • QA • DELIVER
                  </span>
                </div>
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </section>

      {/* Mission, Vision & Brand Story */}
      <section className="border-t border-[#786BFF]/12 bg-[#11102B] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Brand Story (Magnifying Loupe & Opus) */}
            <Reveal className="lg:col-span-12">
              <article className="relative overflow-hidden rounded-3xl border border-[#786BFF]/25 bg-gradient-to-br from-[#191747]/70 via-[#0B0A1F] to-[#0B0A1F] p-8 sm:p-10">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-[#786BFF]/30 bg-[#191747]/80 px-3.5 py-1">
                      <Search className="h-3.5 w-3.5 text-[#786BFF]" />
                      <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#A6A5C4]">
                        Brand Story
                      </span>
                    </div>
                    <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F7F7FF] sm:text-3xl">
                      Craft inspected at diamond-level{" "}
                      <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                        precision.
                      </span>
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-[#A6A5C4] sm:text-base">
                      {SITE_CONFIG.brandStory}
                    </p>
                  </div>

                  <div className="flex justify-start lg:col-span-4 lg:justify-end">
                    <div className="rounded-2xl border border-[#786BFF]/25 bg-[#11102B]/90 p-6 text-left">
                      <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#786BFF]">
                        Latin Root
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-serif-accent)] text-4xl italic text-[#F7F7FF]">
                        Opus
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#A6A5C4]">
                        &ldquo;A work or piece of art&rdquo; — evaluated through
                        detail, care, and lasting craft.
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Mission */}
            <Reveal delay={70} className="lg:col-span-6">
              <article className="flex h-full flex-col justify-between rounded-3xl border border-[#786BFF]/18 bg-[#0B0A1F]/85 p-8">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#786BFF]/30 bg-[#191747] text-[#786BFF]">
                      <Compass className="h-5 w-5" />
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#F7F7FF]">
                      Our Mission
                    </h2>
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-[#F7F7FF]/90 sm:text-lg">
                    &ldquo;{SITE_CONFIG.mission}&rdquo;
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Vision */}
            <Reveal delay={140} className="lg:col-span-6">
              <article className="flex h-full flex-col justify-between rounded-3xl border border-[#786BFF]/18 bg-[#0B0A1F]/85 p-8">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#786BFF]/30 bg-[#191747] text-[#786BFF]">
                      <Eye className="h-5 w-5" />
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#F7F7FF]">
                      Our Vision
                    </h2>
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-[#F7F7FF]/90 sm:text-lg">
                    &ldquo;{SITE_CONFIG.vision}&rdquo;
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What GetOpus Is / Is Not + Target Partners */}
      <section className="border-t border-[#786BFF]/12 bg-[#0B0A1F] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#786BFF]/15 pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
                  How We Operate
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F7F7FF] sm:text-4xl">
                  Managed accountability,{" "}
                  <span className="font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                    never a guessing game.
                  </span>
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[#786BFF]/35 bg-[#191747]/70 px-6 py-3 text-sm font-semibold text-[#F7F7FF] transition-all hover:border-[#786BFF] hover:bg-[#5146E5]"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal delay={60}>
              <div className="h-full rounded-3xl border border-[#786BFF]/25 bg-[#11102B]/80 p-8">
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#786BFF]">
                  What GetOpus Is
                </p>
                <ul className="mt-6 space-y-4">
                  {WHAT_WE_ARE.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#F7F7FF]/90 sm:text-base"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#5146E5]/30 text-[#786BFF]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-full rounded-3xl border border-[#786BFF]/15 bg-[#11102B]/45 p-8">
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#A6A5C4]">
                  What GetOpus Is Not
                </p>
                <ul className="mt-6 space-y-4">
                  {WHAT_WE_ARE_NOT.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#A6A5C4] sm:text-base"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#786BFF]/25 bg-[#0B0A1F] text-[#A6A5C4]">
                        <X className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Target Customers */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_CUSTOMERS.map((group, idx) => (
              <Reveal key={group.title} delay={idx * 55}>
                <div className="h-full rounded-2xl border border-[#786BFF]/15 bg-[#11102B]/65 p-6">
                  <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#786BFF]">
                    {group.label}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-[#F7F7FF]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A6A5C4]">
                    {group.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
