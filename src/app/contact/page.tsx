import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/Reveal";
import { WordReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact",
  alternates: {
    canonical: "/contact",
  },
  description:
    "Have a project in mind? Share your video editing or social media design requirements with GetOpus to get started.",
};

export default function ContactPage() {
  return (
    <div className="on-dark relative overflow-hidden bg-[var(--bg-obsidian)] pt-32 pb-24 transition-colors duration-300 lg:pt-40 lg:pb-32">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="animate-page-enter text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                Project Enquiry
              </p>
              <h1 className="mt-5 font-[family-name:var(--font-display)] text-5xl font-bold uppercase leading-[0.98] tracking-tight text-[var(--text-light)] sm:text-6xl lg:text-[4.5rem]">
                <WordReveal text="HAVE A PROJECT" />
                <span className="block">
                  <WordReveal
                    text="IN MIND?"
                    delay={160}
                    highlightWords={["IN", "MIND?"]}
                    highlightClassName="font-semibold italic text-[var(--accent-gold)]"
                  />
                </span>
              </h1>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <Suspense
                fallback={
                  <div className="h-[640px] animate-pulse border border-[var(--rule-dark)] bg-[var(--bg-obsidian-soft)]" />
                }
              >
                <ContactForm />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
