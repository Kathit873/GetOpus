import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Search, X } from "lucide-react";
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
    <div className="bg-[#0D0C14]">
      {/* Editorial Hero (Dark Obsidian) */}
      <section className="on-dark relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="animate-page-enter max-w-4xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2B842]">
              About GetOpus
            </p>
            <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.06] tracking-tight text-[#F5F1E8] sm:text-5xl lg:text-6xl">
              Getting creative work done shouldn&apos;t be{" "}
              <span className="font-semibold italic text-[#E2B842]">
                complicated.
              </span>
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-relaxed text-[#A8A399] sm:text-lg">
              Businesses often spend time finding video editors, designers and
              other creative professionals, managing communication and making sure
              everything is delivered on time. GetOpus makes this easier. We help
              businesses and marketing agencies get their creative work done by
              finding the right professionals and managing the entire process.
              From understanding your requirements to coordinating the work and
              delivering the final output, we take care of it.{" "}
              <span className="font-medium text-[#F5F1E8]">
                You tell us what you need. We take care of the rest.
              </span>
            </p>
          </div>

          <ParallaxLayer speed={-0.025} className="mt-14">
            <div className="border border-[#F5F1E8]/15 bg-[#15141F] p-2.5">
              <div className="relative aspect-[16/8] overflow-hidden">
                <Image
                  src="/images/hero-studio.jpg"
                  alt="GetOpus creative direction desk and studio space"
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C14]/85 via-transparent to-[#0D0C14]/25" />
                <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2B842]">
                      {SITE_CONFIG.tagline}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-[#F5F1E8] sm:text-lg">
                      {SITE_CONFIG.corePromise}
                    </p>
                  </div>
                  <span className="border border-[#F5F1E8]/20 bg-[#0D0C14]/80 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#A8A399]">
                    Brief • Match • QA • Deliver
                  </span>
                </div>
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </section>

      {/* Brand Story, Mission & Vision (Warm Sidewalk Cream Paper) */}
      <section className="on-light border-t border-[#171715]/14 bg-[#EFE5D6] py-24 text-[#171715] lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Brand Story */}
            <Reveal className="lg:col-span-12">
              <article className="border border-[#171715]/18 bg-[#E4D7C3]/75 p-8 sm:p-10">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <div className="inline-flex items-center gap-2 border border-[#171715]/20 px-3 py-1">
                      <Search className="h-3.5 w-3.5 text-[#AD4A3B]" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5C574F]">
                        Brand Story
                      </span>
                    </div>
                    <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#171715] sm:text-3xl">
                      Craft inspected at diamond-level{" "}
                      <span className="font-semibold italic text-[#AD4A3B]">
                        precision.
                      </span>
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-[#5C574F] sm:text-base">
                      {SITE_CONFIG.brandStory}
                    </p>
                  </div>

                  <div className="flex justify-start lg:col-span-4 lg:justify-end">
                    <div className="border border-[#171715]/20 bg-[#EFE5D6] p-6 text-left">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#AD4A3B]">
                        Latin Root
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-4xl font-bold italic text-[#171715]">
                        Opus
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#5C574F]">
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
              <article className="flex h-full flex-col justify-between border border-[#171715]/18 bg-[#EFE5D6] p-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#AD4A3B]">
                    01 / Mission
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[#171715]">
                    Our Mission
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#5C574F] sm:text-lg">
                    &ldquo;{SITE_CONFIG.mission}&rdquo;
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Vision */}
            <Reveal delay={140} className="lg:col-span-6">
              <article className="flex h-full flex-col justify-between border border-[#171715]/18 bg-[#EFE5D6] p-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#AD4A3B]">
                    02 / Vision
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[#171715]">
                    Our Vision
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#5C574F] sm:text-lg">
                    &ldquo;{SITE_CONFIG.vision}&rdquo;
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What GetOpus Is / Is Not + Target Partners (Dark Obsidian) */}
      <section className="on-dark border-t border-[#F5F1E8]/12 bg-[#0D0C14] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#F5F1E8]/14 pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2B842]">
                  How We Operate
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F5F1E8] sm:text-4xl">
                  Managed accountability,{" "}
                  <span className="font-semibold italic text-[#E2B842]">
                    never a guessing game.
                  </span>
                </h2>
              </div>
              <Link
                href="/contact"
                className="cta-wipe inline-flex w-fit items-center gap-2 rounded-[2px] bg-[#E2B842] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#171715] transition-colors [--cta-wipe-bg:#F5F1E8]"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal delay={60}>
              <div className="h-full border border-[#F5F1E8]/16 bg-[#15141F] p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2B842]">
                  What GetOpus Is
                </p>
                <ul className="mt-6 space-y-4">
                  {WHAT_WE_ARE.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#F5F1E8]/90 sm:text-base"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#E2B842]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-full border border-[#F5F1E8]/12 bg-[#0D0C14] p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A8A399]">
                  What GetOpus Is Not
                </p>
                <ul className="mt-6 space-y-4">
                  {WHAT_WE_ARE_NOT.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#A8A399] sm:text-base"
                    >
                      <X className="mt-1 h-4 w-4 shrink-0 text-[#A8A399]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-px border border-[#F5F1E8]/14 bg-[#F5F1E8]/14 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_CUSTOMERS.map((group, idx) => (
              <Reveal key={group.title} delay={idx * 55}>
                <div className="h-full bg-[#0D0C14] p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E2B842]">
                    {group.label}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-[#F5F1E8]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8A399]">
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
