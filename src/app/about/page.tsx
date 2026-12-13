import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SITE_CONFIG, TARGET_CUSTOMERS } from "@/config/site";
import { ParallaxLayer, Reveal } from "@/components/Reveal";
import { DrawRule, Magnetic, WordReveal } from "@/components/MotionPrimitives";
import { BrandStoryLoupe } from "@/components/about/BrandStoryLoupe";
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
    <div className="bg-[var(--bg-obsidian)] transition-colors duration-300">
      {/* Editorial Hero (Dark Obsidian) */}
      <section className="on-dark relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-4xl">
            <p className="animate-page-enter text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
              About GetOpus
            </p>
            <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.06] tracking-tight text-[var(--text-light)] sm:text-5xl lg:text-6xl">
              <WordReveal
                text="Getting creative work done shouldn't be complicated."
                highlightWords={["complicated."]}
                highlightClassName="font-semibold italic text-[var(--accent-gold)]"
              />
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-relaxed text-[var(--text-light-muted)] sm:text-lg">
              Businesses often spend time finding video editors, designers and
              other creative professionals, managing communication and making sure
              everything is delivered on time. GetOpus makes this easier. We help
              businesses and marketing agencies get their creative work done by
              finding the right professionals and managing the entire process.
              From understanding your requirements to coordinating the work and
              delivering the final output, we take care of it.{" "}
              <span className="font-medium text-[var(--text-light)]">
                You tell us what you need. We take care of the rest.
              </span>
            </p>
          </div>

          <ParallaxLayer speed={-0.025} className="mt-14">
            <div className="border border-[var(--rule-dark)] bg-[var(--bg-obsidian-soft)] p-2.5 transition-transform duration-500 hover:-translate-y-1">
              <div className="relative aspect-[16/8] overflow-hidden">
                <Image
                  src="/images/hero-studio.jpg"
                  alt="GetOpus creative direction desk and studio space"
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-obsidian)]/85 via-transparent to-[var(--bg-obsidian)]/25" />
                <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                      {SITE_CONFIG.tagline}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-light)] sm:text-lg">
                      {SITE_CONFIG.corePromise}
                    </p>
                  </div>
                  <span className="border border-[var(--rule-dark)] bg-[var(--bg-obsidian)]/85 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-light-muted)]">
                    Brief • Match • QA • Deliver
                  </span>
                </div>
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </section>

      {/* Brand Story (with interactive Loupe), Mission & Vision */}
      <section className="on-light border-t border-[var(--rule-light)] bg-[var(--bg-cream)] py-24 text-[var(--ink-dark)] transition-colors duration-300 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-12">
              <BrandStoryLoupe story={SITE_CONFIG.brandStory} />
            </Reveal>

            <Reveal delay={70} className="lg:col-span-6">
              <article className="group flex h-full flex-col justify-between border border-[var(--ink-dark)]/18 bg-[var(--bg-cream)] p-8 transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--ink-dark)]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
                    01 / Mission
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--ink-dark)]">
                    Our Mission
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                    &ldquo;{SITE_CONFIG.mission}&rdquo;
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={140} className="lg:col-span-6">
              <article className="group flex h-full flex-col justify-between border border-[var(--ink-dark)]/18 bg-[var(--bg-cream)] p-8 transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--ink-dark)]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
                    02 / Vision
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--ink-dark)]">
                    Our Vision
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                    &ldquo;{SITE_CONFIG.vision}&rdquo;
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What GetOpus Is / Is Not + Target Partners */}
      <section className="on-dark border-t border-[var(--rule-dark)] bg-[var(--bg-obsidian)] py-24 transition-colors duration-300 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                  How We Operate
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--text-light)] sm:text-4xl">
                  <WordReveal
                    text="Managed accountability, never a guessing game."
                    highlightWords={["never", "a", "guessing", "game."]}
                    highlightClassName="font-semibold italic text-[var(--accent-gold)]"
                  />
                </h2>
              </div>
              <Magnetic strength={0.18}>
                <Link
                  href="/contact"
                  className="cta-wipe inline-flex w-fit items-center gap-2 rounded-[2px] bg-[var(--accent-gold)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-dark)] transition-colors [--cta-wipe-bg:var(--text-light)]"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Magnetic>
            </div>
          </Reveal>

          <DrawRule />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal delay={60}>
              <div className="h-full border border-[var(--rule-dark)] bg-[var(--bg-obsidian-soft)] p-8 transition-colors duration-300 hover:border-[var(--accent-gold)]/50">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                  What GetOpus Is
                </p>
                <ul className="mt-6 space-y-4">
                  {WHAT_WE_ARE.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-light)]/90 sm:text-base"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-full border border-[var(--rule-dark)] bg-[var(--bg-obsidian)] p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-light-muted)]">
                  What GetOpus Is Not
                </p>
                <ul className="mt-6 space-y-4">
                  {WHAT_WE_ARE_NOT.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-light-muted)] sm:text-base"
                    >
                      <X className="mt-1 h-4 w-4 shrink-0 text-[var(--text-light-muted)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-px border border-[var(--rule-dark)] bg-[var(--rule-dark)] sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_CUSTOMERS.map((group, idx) => (
              <Reveal key={group.title} delay={idx * 55}>
                <div className="group h-full bg-[var(--bg-obsidian)] p-6 transition-colors duration-200 hover:bg-[var(--bg-obsidian-soft)]">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                    {group.label}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-light)] transition-transform duration-200 group-hover:translate-x-1">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-light-muted)]">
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
