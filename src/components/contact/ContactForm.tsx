"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { SERVICES, TIMELINE_OPTIONS } from "@/config/site";

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  timeline: string;
  budget: string;
  referenceLinks: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "One-Time Projects",
  "Ongoing Creative Support",
  "Multiple Services",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolveInitialService(param: string): string {
  if (!param) return "";
  const lower = param.toLowerCase();
  const exact = SERVICE_OPTIONS.find((opt) => opt.toLowerCase() === lower);
  if (exact) return exact;
  const byShort = SERVICES.find(
    (s) => s.shortCategory.toLowerCase() === lower
  );
  return byShort ? byShort.title : "";
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service") ?? "";

  const [form, setForm] = useState<FormState>({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    service: resolveInitialService(initialServiceParam),
    description: "",
    timeline: "",
    budget: "",
    referenceLinks: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.phone.trim().length < 7) {
      nextErrors.phone = "Please enter a phone or WhatsApp number.";
    }
    if (!form.service) {
      nextErrors.service = "Please select the service required.";
    }
    if (form.description.trim().length < 15) {
      nextErrors.description =
        "Please describe your requirements and quantity if known (15+ characters).";
    }
    if (!form.timeline) {
      nextErrors.timeline = "Please choose your expected timeline.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setServerMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
        errors?: Partial<Record<keyof FormState, string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatus("error");
        setServerMessage(
          data.message ??
            "Something went wrong submitting your enquiry. Please check your details and try again."
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId ?? "");
      setServerMessage(
        data.message ??
          "Thank you for reaching out. Your project enquiry has been captured."
      );
    } catch {
      setStatus("error");
      setServerMessage(
        "Unable to reach the submission endpoint. Please verify your connection and try again."
      );
    }
  };

  const resetForm = () => {
    setForm({
      fullName: "",
      company: "",
      email: "",
      phone: "",
      service: "",
      description: "",
      timeline: "",
      budget: "",
      referenceLinks: "",
    });
    setErrors({});
    setStatus("idle");
    setServerMessage("");
    setReferenceId("");
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-[#786BFF]/40 bg-gradient-to-b from-[#191747]/70 to-[#11102B] p-8 sm:p-10"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#786BFF]/40 bg-[#5146E5]/25 text-[#786BFF]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F7F7FF] sm:text-3xl">
          Enquiry Received
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A6A5C4] sm:text-base">
          Thanks,{" "}
          <span className="font-semibold text-[#F7F7FF]">{form.fullName}</span>.
          We&apos;ve captured your brief for{" "}
          <span className="font-medium text-[#F7F7FF]">{form.service}</span>{" "}
          (timeline:{" "}
          <span className="font-medium text-[#F7F7FF]">{form.timeline}</span>).
        </p>

        {referenceId && (
          <p className="mt-4 inline-block rounded-lg border border-[#786BFF]/25 bg-[#0B0A1F] px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[#786BFF]">
            Enquiry ID: {referenceId}
          </p>
        )}

        <div className="mt-6 rounded-2xl border border-[#786BFF]/20 bg-[#0B0A1F]/80 p-4 text-xs leading-relaxed text-[#A6A5C4]">
          <strong className="text-[#F7F7FF]">Integration Note:</strong> Connect
          your email notifications and Notion / spreadsheet lead tracker inside{" "}
          <code className="font-[family-name:var(--font-mono)] text-[#786BFF]">
            src/app/api/contact/route.ts
          </code>
          .
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#786BFF]/35 bg-[#191747] px-6 py-3 text-sm font-semibold text-[#F7F7FF] transition-colors hover:bg-[#5146E5]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Send Another Enquiry</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#786BFF]/22 bg-gradient-to-b from-[#11102B] to-[#0B0A1F] p-7 shadow-[0_24px_80px_rgba(5,4,18,0.7)] sm:p-10"
    >
      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-950/35 p-4 text-sm text-rose-100"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
          <span>{serverMessage}</span>
        </div>
      )}

      {/* Full Name & Company */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A6A5C4]"
          >
            Full Name <span className="text-[#786BFF]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={`mt-2.5 w-full rounded-xl border bg-[#0B0A1F]/90 px-4 py-3 text-sm text-[#F7F7FF] placeholder-[#A6A5C4]/45 transition-colors focus:border-[#786BFF] focus:outline-none ${
              errors.fullName ? "border-rose-400/70" : "border-[#786BFF]/22"
            }`}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-rose-300">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A6A5C4]"
          >
            Company / Business Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Business, brand, or agency name"
            value={form.company}
            onChange={(e) => handleChange("company", e.target.value)}
            className="mt-2.5 w-full rounded-xl border border-[#786BFF]/22 bg-[#0B0A1F]/90 px-4 py-3 text-sm text-[#F7F7FF] placeholder-[#A6A5C4]/45 transition-colors focus:border-[#786BFF] focus:outline-none"
          />
        </div>
      </div>

      {/* Email & Phone / WhatsApp */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A6A5C4]"
          >
            Email Address <span className="text-[#786BFF]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`mt-2.5 w-full rounded-xl border bg-[#0B0A1F]/90 px-4 py-3 text-sm text-[#F7F7FF] placeholder-[#A6A5C4]/45 transition-colors focus:border-[#786BFF] focus:outline-none ${
              errors.email ? "border-rose-400/70" : "border-[#786BFF]/22"
            }`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-rose-300">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A6A5C4]"
          >
            Phone / WhatsApp Number <span className="text-[#786BFF]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={`mt-2.5 w-full rounded-xl border bg-[#0B0A1F]/90 px-4 py-3 text-sm text-[#F7F7FF] placeholder-[#A6A5C4]/45 transition-colors focus:border-[#786BFF] focus:outline-none ${
              errors.phone ? "border-rose-400/70" : "border-[#786BFF]/22"
            }`}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs text-rose-300">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Service Required */}
      <div className="mt-6">
        <label
          htmlFor="service"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A6A5C4]"
        >
          Service Required <span className="text-[#786BFF]">*</span>
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={(e) => handleChange("service", e.target.value)}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "service-error" : undefined}
          className={`mt-2.5 w-full rounded-xl border bg-[#0B0A1F]/90 px-4 py-3 text-sm text-[#F7F7FF] transition-colors focus:border-[#786BFF] focus:outline-none ${
            errors.service ? "border-rose-400/70" : "border-[#786BFF]/22"
          }`}
        >
          <option value="" disabled>
            Select a service...
          </option>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-[#11102B]">
              {option}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="service-error" className="mt-1.5 text-xs text-rose-300">
            {errors.service}
          </p>
        )}
      </div>

      {/* Expected Timeline */}
      <div className="mt-6">
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A6A5C4]">
          Expected Timeline <span className="text-[#786BFF]">*</span>
        </span>
        <div
          role="radiogroup"
          aria-label="Expected Timeline"
          className="mt-2.5 flex flex-wrap gap-2.5"
        >
          {TIMELINE_OPTIONS.map((option) => {
            const selected = form.timeline === option;
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => handleChange("timeline", option)}
                className={`rounded-xl border px-4 py-2.5 text-xs font-medium transition-all ${
                  selected
                    ? "border-[#786BFF] bg-[#191747] text-[#F7F7FF] shadow-[0_0_20px_rgba(81,70,229,0.25)]"
                    : "border-[#786BFF]/20 bg-[#0B0A1F]/80 text-[#A6A5C4] hover:border-[#786BFF]/45 hover:text-[#F7F7FF]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
        {errors.timeline && (
          <p className="mt-1.5 text-xs text-rose-300">{errors.timeline}</p>
        )}
      </div>

      {/* Project Description & Quantity */}
      <div className="mt-6">
        <label
          htmlFor="description"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A6A5C4]"
        >
          Project Description &amp; Quantity (if known){" "}
          <span className="text-[#786BFF]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          placeholder="Tell us what deliverables you need, approximate quantity (e.g., 4 Reels + 2 carousels), and any style preferences..."
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "description-error" : undefined}
          className={`mt-2.5 w-full resize-y rounded-xl border bg-[#0B0A1F]/90 px-4 py-3 text-sm text-[#F7F7FF] placeholder-[#A6A5C4]/45 transition-colors focus:border-[#786BFF] focus:outline-none ${
            errors.description ? "border-rose-400/70" : "border-[#786BFF]/22"
          }`}
        />
        {errors.description && (
          <p id="description-error" className="mt-1.5 text-xs text-rose-300">
            {errors.description}
          </p>
        )}
      </div>

      {/* Budget (Optional) & Reference Links (Optional) */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="budget"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A6A5C4]"
          >
            Budget (optional)
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            placeholder="Optional — share a target budget if any"
            value={form.budget}
            onChange={(e) => handleChange("budget", e.target.value)}
            className="mt-2.5 w-full rounded-xl border border-[#786BFF]/22 bg-[#0B0A1F]/90 px-4 py-3 text-sm text-[#F7F7FF] placeholder-[#A6A5C4]/45 transition-colors focus:border-[#786BFF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="referenceLinks"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A6A5C4]"
          >
            Reference Links (optional)
          </label>
          <input
            id="referenceLinks"
            name="referenceLinks"
            type="text"
            placeholder="Drive folder, Instagram reel, or style reference URL"
            value={form.referenceLinks}
            onChange={(e) => handleChange("referenceLinks", e.target.value)}
            className="mt-2.5 w-full rounded-xl border border-[#786BFF]/22 bg-[#0B0A1F]/90 px-4 py-3 text-sm text-[#F7F7FF] placeholder-[#A6A5C4]/45 transition-colors focus:border-[#786BFF] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#786BFF]/15 pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-[#A6A5C4]">
          Custom-scoped per brief — no rigid packages.
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#5146E5] px-7 py-3.5 text-sm font-semibold text-[#F7F7FF] shadow-[0_0_28px_rgba(81,70,229,0.45)] transition-all duration-300 hover:bg-[#786BFF] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
