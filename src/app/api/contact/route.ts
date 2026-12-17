import { NextResponse } from "next/server";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { getSupabaseAdmin } from "@/lib/supabase";

interface InquiryPayload {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  service?: string;
  description?: string;
  timeline?: string;
  budget?: string;
  referenceLinks?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function sendOptionalEmailAlert(record: {
  referenceId: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  timeline: string;
  description: string;
  budget: string;
  referenceLinks: string;
}) {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) return;

  const notifyTo =
    process.env.CONTACT_NOTIFY_EMAIL?.trim() || "getopus.official@gmail.com";

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "GetOpus Enquiries <onboarding@resend.dev>",
        to: [notifyTo],
        reply_to: record.email,
        subject: `New GetOpus Enquiry (${record.referenceId}) from ${record.fullName}`,
        text: [
          `Enquiry ID: ${record.referenceId}`,
          `Name: ${record.fullName}`,
          `Company: ${record.company || "N/A"}`,
          `Email: ${record.email}`,
          `Phone / WhatsApp: ${record.phone}`,
          `Service: ${record.service}`,
          `Timeline: ${record.timeline}`,
          `Budget: ${record.budget || "Not specified"}`,
          `Reference Links: ${record.referenceLinks || "None"}`,
          "",
          "Project Description:",
          record.description,
        ].join("\n"),
      }),
    });
  } catch (err) {
    console.warn("[GetOpus Email Notification Warning]", err);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const fullName = body.fullName?.trim() ?? "";
    const company = body.company?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const service = body.service?.trim() ?? "";
    const description = body.description?.trim() ?? "";
    const timeline = body.timeline?.trim() ?? "";
    const budget = body.budget?.trim() ?? "";
    const referenceLinks = body.referenceLinks?.trim() ?? "";

    const errors: Record<string, string> = {};

    if (fullName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please provide a valid email address.";
    }
    if (phone.length < 7) {
      errors.phone = "Please provide a phone or WhatsApp number.";
    }
    if (!service) {
      errors.service = "Please select the service required.";
    }
    if (description.length < 15) {
      errors.description =
        "Please share your project details and approximate quantity (15+ characters).";
    }
    if (!timeline) {
      errors.timeline = "Please select your expected timeline.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const referenceId = `GO-${new Date().getFullYear()}-${Date.now()
      .toString(36)
      .toUpperCase()}`;

    const supabase = getSupabaseAdmin();

    if (supabase) {
      const { error } = await supabase.from("enquiries").insert({
        reference_id: referenceId,
        full_name: fullName,
        company: company || null,
        email,
        phone,
        service,
        timeline,
        description,
        budget: budget || null,
        reference_links: referenceLinks || null,
      });

      if (error) {
        console.error("[GetOpus Supabase Insert Error]", error.message);
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not save your enquiry right now. Please try again or reach us at getopus.official@gmail.com.",
          },
          { status: 500 }
        );
      }

      await sendOptionalEmailAlert({
        referenceId,
        fullName,
        company,
        email,
        phone,
        service,
        timeline,
        description,
        budget,
        referenceLinks,
      });

      return NextResponse.json(
        {
          ok: true,
          referenceId,
          storage: "supabase",
          message:
            "Thank you! Your project enquiry has been saved and our team will reach out shortly.",
        },
        { status: 200 }
      );
    }

    // In local development without Supabase keys configured yet, persist to .data/enquiries.jsonl
    if (process.env.NODE_ENV !== "production") {
      const dataDir = path.join(process.cwd(), ".data");
      await mkdir(dataDir, { recursive: true });
      const record = {
        referenceId,
        receivedAt: new Date().toISOString(),
        fullName,
        company,
        email,
        phone,
        service,
        timeline,
        description,
        budget: budget || null,
        referenceLinks: referenceLinks || null,
      };
      await appendFile(
        path.join(dataDir, "enquiries.jsonl"),
        `${JSON.stringify(record)}\n`,
        "utf8"
      );

      console.info("[GetOpus Local Dev Enquiry Saved]", record);

      return NextResponse.json(
        {
          ok: true,
          referenceId,
          storage: "local-dev",
          message:
            "Saved locally for development preview. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to store in your cloud database.",
        },
        { status: 200 }
      );
    }

    // In production, never silently drop a lead if cloud DB env vars are not configured
    return NextResponse.json(
      {
        ok: false,
        message:
          "Enquiry database is not configured yet. Please email getopus.official@gmail.com or message us on WhatsApp at 9313615505.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "We could not process your request right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
