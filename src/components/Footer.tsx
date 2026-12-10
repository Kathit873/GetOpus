"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Globe, Mail, MessageSquare } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { Magnetic } from "./MotionPrimitives";
import { SITE_CONFIG } from "@/config/site";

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
                  Get a Quote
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
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--rule-dark)] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--text-light-muted)]">
            © 2026 {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}). Your On-Demand
            Creative Partner.
          </p>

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
    </footer>
  );
}
