import { NextResponse } from "next/server";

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

    /**
     * BACKEND INTEGRATION HOOK (GetOpus Brief Section 9 & 14):
     * 1. Send email notification to the founder/operations inbox (e.g., Resend, Postmark).
     * 2. Store lead into Notion or spreadsheet lead tracker (Lead -> Client -> Brief -> Freelancer).
     */
    const submissionRecord = {
      id: `GO-${new Date().getFullYear()}-${Date.now().toString(36).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
      fullName,
      company,
      email,
      phone,
      service,
      description,
      timeline,
      budget: budget || "Not specified",
      referenceLinks: referenceLinks || "None provided",
    };

    console.info("[GetOpus Enquiry Received]", submissionRecord);

    return NextResponse.json(
      {
        ok: true,
        referenceId: submissionRecord.id,
        message:
          "Your project enquiry has been logged. Connect your email notification and Notion/spreadsheet lead tracker in src/app/api/contact/route.ts.",
      },
      { status: 200 }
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
