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
        className="border border-[#171715]/20 bg-[#EFE5D6] p-8 text-[#171715] sm:p-10"
      >
        <CheckCircle2 className="h-8 w-8 text-[#AD4A3B]" />
        <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#171715] sm:text-3xl">
          Enquiry Received
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#5C574F] sm:text-base">
          Thanks,{" "}
          <span className="font-semibold text-[#171715]">{form.fullName}</span>.
          We&apos;ve captured your brief for{" "}
          <span className="font-medium text-[#171715]">{form.service}</span>{" "}
          (timeline:{" "}
          <span className="font-medium text-[#171715]">{form.timeline}</span>).
        </p>

        {referenceId && (
          <p className="mt-4 inline-block border border-[#171715]/25 bg-[#E4D7C3] px-3 py-1.5 text-xs font-semibold text-[#171715]">
            Enquiry ID: {referenceId}
          </p>
        )}

        <div className="mt-6 border border-[#171715]/15 bg-[#E4D7C3]/70 p-4 text-xs leading-relaxed text-[#5C574F]">
          <strong className="text-[#171715]">Integration Note:</strong> Connect
          your email notifications and Notion / spreadsheet lead tracker inside{" "}
          <code className="font-semibold text-[#171715]">
            src/app/api/contact/route.ts
          </code>
          .
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex items-center gap-2 rounded-[2px] bg-[#171715] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#EFE5D6] transition-colors hover:bg-[#AD4A3B]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Send Another Enquiry</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="on-light relative border border-[#171715]/20 bg-[var(--bg-cream)] text-[var(--ink-dark)] shadow-[10px_10px_0px_rgba(226,184,66,0.2)] transition-shadow duration-300 hover:shadow-[12px_12px_0px_var(--accent-gold)]"
    >
      <div className="airmail-stripe h-1.5 w-full" />
      <div className="p-7 sm:p-10">
      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 border border-[#AD4A3B] bg-[#AD4A3B]/10 p-4 text-sm text-[#171715]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#AD4A3B]" />
          <span>{serverMessage}</span>
        </div>
      )}

      {/* Full Name & Company */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]"
          >
            Full Name <span className="text-[#AD4A3B]">*</span>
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
            className={`mt-2 w-full border bg-[#F5EFE5] px-4 py-3 text-sm text-[#171715] placeholder-[#5C574F]/60 transition-colors focus:border-[#171715] focus:outline-none ${
              errors.fullName ? "border-[#AD4A3B]" : "border-[#171715]/20"
            }`}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs font-medium text-[#AD4A3B]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]"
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
            className="mt-2 w-full border border-[#171715]/20 bg-[#F5EFE5] px-4 py-3 text-sm text-[#171715] placeholder-[#5C574F]/60 transition-colors focus:border-[#171715] focus:outline-none"
          />
        </div>
      </div>

      {/* Email & Phone / WhatsApp */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]"
          >
            Email Address <span className="text-[#AD4A3B]">*</span>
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
            className={`mt-2 w-full border bg-[#F5EFE5] px-4 py-3 text-sm text-[#171715] placeholder-[#5C574F]/60 transition-colors focus:border-[#171715] focus:outline-none ${
              errors.email ? "border-[#AD4A3B]" : "border-[#171715]/20"
            }`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs font-medium text-[#AD4A3B]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]"
          >
            Phone / WhatsApp Number <span className="text-[#AD4A3B]">*</span>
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
            className={`mt-2 w-full border bg-[#F5EFE5] px-4 py-3 text-sm text-[#171715] placeholder-[#5C574F]/60 transition-colors focus:border-[#171715] focus:outline-none ${
              errors.phone ? "border-[#AD4A3B]" : "border-[#171715]/20"
            }`}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs font-medium text-[#AD4A3B]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Service Required */}
      <div className="mt-6">
        <label
          htmlFor="service"
          className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]"
        >
          Service Required <span className="text-[#AD4A3B]">*</span>
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={(e) => handleChange("service", e.target.value)}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "service-error" : undefined}
          className={`mt-2 w-full border bg-[#F5EFE5] px-4 py-3 text-sm text-[#171715] transition-colors focus:border-[#171715] focus:outline-none ${
            errors.service ? "border-[#AD4A3B]" : "border-[#171715]/20"
          }`}
        >
          <option value="" disabled>
            Select a service...
          </option>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-[#EFE5D6]">
              {option}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="service-error" className="mt-1.5 text-xs font-medium text-[#AD4A3B]">
            {errors.service}
          </p>
        )}
      </div>

      {/* Expected Timeline */}
      <div className="mt-6">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]">
          Expected Timeline <span className="text-[#AD4A3B]">*</span>
        </span>
        <div
          role="radiogroup"
          aria-label="Expected Timeline"
          className="mt-2.5 flex flex-wrap gap-2"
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
                className={`border px-4 py-2 text-xs font-medium transition-colors ${
                  selected
                    ? "border-[#171715] bg-[#171715] text-[#EFE5D6]"
                    : "border-[#171715]/20 bg-[#F5EFE5] text-[#5C574F] hover:border-[#171715] hover:text-[#171715]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
        {errors.timeline && (
          <p className="mt-1.5 text-xs font-medium text-[#AD4A3B]">
            {errors.timeline}
          </p>
        )}
      </div>

      {/* Project Description & Quantity */}
      <div className="mt-6">
        <label
          htmlFor="description"
          className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]"
        >
          Project Description &amp; Quantity (if known){" "}
          <span className="text-[#AD4A3B]">*</span>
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
          className={`mt-2 w-full resize-y border bg-[#F5EFE5] px-4 py-3 text-sm text-[#171715] placeholder-[#5C574F]/60 transition-colors focus:border-[#171715] focus:outline-none ${
            errors.description ? "border-[#AD4A3B]" : "border-[#171715]/20"
          }`}
        />
        {errors.description && (
          <p id="description-error" className="mt-1.5 text-xs font-medium text-[#AD4A3B]">
            {errors.description}
          </p>
        )}
      </div>

      {/* Budget & Reference Links */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="budget"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]"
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
            className="mt-2 w-full border border-[#171715]/20 bg-[#F5EFE5] px-4 py-3 text-sm text-[#171715] placeholder-[#5C574F]/60 transition-colors focus:border-[#171715] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="referenceLinks"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]"
          >
            Reference Links (optional)
          </label>
          <input
            id="referenceLinks"
            name="referenceLinks"
            type="text"
            placeholder="Drive folder, Instagram reel, or style URL"
            value={form.referenceLinks}
            onChange={(e) => handleChange("referenceLinks", e.target.value)}
            className="mt-2 w-full border border-[#171715]/20 bg-[#F5EFE5] px-4 py-3 text-sm text-[#171715] placeholder-[#5C574F]/60 transition-colors focus:border-[#171715] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#171715]/14 pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-[#5C574F]">
          Custom-scoped per brief — no rigid packages.
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="cta-wipe inline-flex w-full items-center justify-center gap-2.5 rounded-[2px] bg-[#171715] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#EFE5D6] transition-colors hover:text-[#171715] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto [--cta-wipe-bg:#E2B842]"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
      </div>
    </form>
  );
}
