"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Globe, Mail, MessageSquare } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { Magnetic } from "./MotionPrimitives";
import { SITE_CONFIG } from "@/config/site";

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.5h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.43Zm-8.46 18.37h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.6-.23-.37a9.89 9.89 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.92 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FooterChannelIcon({ id }: { id: string }) {
  if (id === "instagram") {
    return (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[var(--accent-gold)]"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (id === "website") {
    return <Globe className="h-3.5 w-3.5 text-[var(--accent-gold)]" />;
  }
  if (id === "whatsapp") {
    return <MessageSquare className="h-3.5 w-3.5 text-[var(--accent-gold)]" />;
  }
  return <Mail className="h-3.5 w-3.5 text-[var(--accent-gold)]" />;
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="on-dark relative z-10 border-t border-[var(--rule-dark)] bg-[var(--bg-obsidian)] transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-block transition-transform duration-200 hover:scale-[1.03]"
            >
              <BrandLogo />
            </Link>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-light-muted)]">
              {SITE_CONFIG.shortPitch}
            </p>
            <div className="mt-7">
              <Magnetic strength={0.18}>
                <Link
                  href="/contact"
                  className="cta-wipe inline-flex items-center justify-center rounded-[2px] border border-[var(--text-light)]/25 bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-light)] transition-colors hover:text-[var(--ink-dark)] [--cta-wipe-bg:var(--accent-gold)]"
                >
                  Get Started
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="editorial-link text-sm text-[var(--text-light-muted)] transition-colors hover:text-[var(--text-light)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#faqs"
                  className="editorial-link text-sm text-[var(--text-light-muted)] transition-colors hover:text-[var(--text-light)]"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Channels Column */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
              Reference &amp; Contact
            </p>
            <ul className="mt-5 divide-y divide-[var(--rule-dark)] border-y border-[var(--rule-dark)]">
              {SITE_CONFIG.contactChannels.map((channel) => (
                <li
                  key={channel.id}
                  className="flex items-center justify-between gap-3 py-3 text-sm"
                >
                  <span className="flex items-center gap-2 text-[var(--text-light-muted)]">
                    <FooterChannelIcon id={channel.id} />
                    <span>{channel.label}</span>
                  </span>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-medium text-[var(--text-light)] hover:text-[var(--accent-gold)]"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <span className="truncate text-xs text-[var(--text-light-muted)]">
                      {channel.value}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Rule */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--rule-dark)] pt-8 md:flex-row md:items-center">
          <p className="text-xs text-[var(--text-light-muted)]">
            © 2026 {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}). Your On-Demand
            Creative Partner.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/917990948702"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Itsah Software Solutions on WhatsApp at +91 7990948702"
              className="group inline-flex items-center gap-2.5 border border-[var(--rule-dark)] bg-[var(--bg-obsidian-soft)]/60 px-3.5 py-2 text-xs text-[var(--text-light-muted)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--text-light)]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] transition-transform duration-200 group-hover:scale-110">
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </span>
              <span className="font-medium text-[var(--text-light)]">
                Itsah Software Solutions
              </span>
              <span className="text-[var(--accent-gold)] tabular-nums">
                +91 7990948702
              </span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2.5 border border-[var(--rule-dark)] px-3.5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-light-muted)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--text-light)]"
            >
              <span>Back to top</span>
              <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-5" />
                <ArrowUp className="absolute h-3.5 w-3.5 translate-y-5 text-[var(--accent-gold)] transition-transform duration-300 group-hover:translate-y-0" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
