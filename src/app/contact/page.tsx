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
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#E2B842"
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
      return <Globe className="h-4 w-4 text-[#E2B842]" />;
    case "whatsapp":
      return <MessageSquare className="h-4 w-4 text-[#E2B842]" />;
    default:
      return <Mail className="h-4 w-4 text-[#E2B842]" />;
  }
}

export default function ContactPage() {
  return (
    <div className="on-dark relative overflow-hidden bg-[#0D0C14] pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column & Channels */}
          <div className="lg:col-span-5">
            <div className="animate-page-enter">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2B842]">
                Project Enquiry
              </p>
              <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.06] tracking-tight text-[#F5F1E8] sm:text-5xl">
                Have a project{" "}
                <span className="block font-semibold italic text-[#E2B842]">
                  in mind?
                </span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#A8A399]">
                Looking for someone to handle your video editing or design
                requirements? Tell us what you need, and let&apos;s see how
                GetOpus can help. Let&apos;s get your creative work started.
              </p>
            </div>

            <Reveal delay={100}>
              <div className="mt-10 border border-[#F5F1E8]/14 bg-[#15141F] p-6">
                <div className="flex items-center justify-between border-b border-[#F5F1E8]/12 pb-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2B842]">
                    Reference &amp; Contact Channels
                  </p>
                  <span className="text-[11px] font-medium text-[#A8A399]">
                    {SITE_CONFIG.domain}
                  </span>
                </div>

                <div className="mt-4 divide-y divide-[#F5F1E8]/10">
                  {SITE_CONFIG.contactChannels.map((channel) => (
                    <div key={channel.id} className="py-3.5">
                      <div className="flex items-center gap-2.5">
                        <ChannelIcon id={channel.id} />
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F1E8]">
                          {channel.label}
                        </span>
                      </div>

                      {channel.href ? (
                        <a
                          href={channel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 block text-sm font-medium text-[#E2B842] hover:underline"
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <p className="mt-1.5 text-xs text-[#A8A399]">
                          {channel.value}
                        </p>
                      )}
                      <p className="mt-0.5 text-[11px] text-[#A8A399]/75">
                        {channel.displayNote}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Column (Tactile Cream Paper Sheet) */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <Suspense
                fallback={
                  <div className="h-[680px] animate-pulse border border-[#F5F1E8]/15 bg-[#15141F]" />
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
