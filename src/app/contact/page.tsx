import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Globe, Mail, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have a project in mind? Share your video editing or social media design requirements with GetOpus to get a tailored quote.",
};

function ChannelIcon({ id }: { id: string }) {
  switch (id) {
    case "instagram":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#786BFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "website":
      return <Globe className="h-4 w-4 text-[#786BFF]" />;
    case "whatsapp":
      return <MessageSquare className="h-4 w-4 text-[#786BFF]" />;
    default:
      return <Mail className="h-4 w-4 text-[#786BFF]" />;
  }
}

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden bg-[#0B0A1F] pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="studio-grid pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-[440px] w-[540px] rounded-full bg-[#5146E5]/16 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column & Channels */}
          <div className="lg:col-span-5">
            <div className="animate-page-enter">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#786BFF]">
                Project Enquiry
              </p>
              <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.06] tracking-tight text-[#F7F7FF] sm:text-5xl">
                Have a project{" "}
                <span className="block font-[family-name:var(--font-serif-accent)] font-normal italic text-[#786BFF]">
                  in mind?
                </span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#A6A5C4]">
                Looking for someone to handle your video editing or design
                requirements? Tell us what you need, and let&apos;s see how
                GetOpus can help. Let&apos;s get your creative work started.
              </p>
            </div>

            <Reveal delay={120}>
              <div className="mt-10 rounded-3xl border border-[#786BFF]/18 bg-[#11102B]/90 p-6">
                <div className="flex items-center justify-between border-b border-[#786BFF]/12 pb-3">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#786BFF]">
                    Reference &amp; Contact Channels
                  </p>
                  <span className="rounded-full border border-[#786BFF]/25 bg-[#191747] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#A6A5C4]">
                    {SITE_CONFIG.domain}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {SITE_CONFIG.contactChannels.map((channel) => (
                    <div
                      key={channel.id}
                      className="rounded-2xl border border-[#786BFF]/12 bg-[#0B0A1F]/80 p-4"
                    >
                      <div className="flex items-center gap-2.5">
                        <ChannelIcon id={channel.id} />
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F7FF]">
                          {channel.label}
                        </span>
                      </div>

                      {channel.href ? (
                        <a
                          href={channel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 block text-sm font-medium text-[#786BFF] hover:underline"
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <p className="mt-2 font-[family-name:var(--font-mono)] text-xs text-[#A6A5C4]">
                          {channel.value}
                        </p>
                      )}
                      <p className="mt-1 text-[11px] text-[#A6A5C4]/70">
                        {channel.displayNote}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <Suspense
                fallback={
                  <div className="h-[680px] animate-pulse rounded-3xl border border-[#786BFF]/15 bg-[#11102B]" />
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
