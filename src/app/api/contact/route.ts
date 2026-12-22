import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  company?: string; // honeypot
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot for basic spam bots.
  if (body.company && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const service = (body.service || "").trim();
  const message = (body.message || "").trim();

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (phone.length < 7) errors.phone = "Please enter a valid phone number.";
  if (!service) errors.service = "Please select a service.";
  if (message.length < 10) errors.message = "Please enter a message (at least 10 characters).";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL || "call.nomanbrothers@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Noman Brothers Website <onboarding@resend.dev>";
  const resendKey = process.env.RESEND_API_KEY;

  // Real delivery: Resend HTTP API (no extra dependency). Configure env vars to enable.
  if (!resendKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email delivery is not configured yet. Please contact us directly by phone or WhatsApp, or ask the site administrator to set RESEND_API_KEY and CONTACT_TO_EMAIL.",
      },
      { status: 503 }
    );
  }

  const subject = `New Website Enquiry: ${service} — ${name}`;
  const text = [
    "New enquiry from the Noman Brothers website",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Service Required: ${service}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111">
      <h2 style="margin:0 0 12px;color:#28251F">New Website Enquiry</h2>
      <p style="margin:0 0 16px;color:#444">A new enquiry was submitted on the Noman Brothers website.</p>
      <table cellpadding="6" cellspacing="0" style="border-collapse:collapse">
        <tr><td style="font-weight:bold;color:#333">Name</td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="font-weight:bold;color:#333">Email</td><td>${escapeHtml(email)}</td></tr>
        <tr><td style="font-weight:bold;color:#333">Phone</td><td>${escapeHtml(phone)}</td></tr>
        <tr><td style="font-weight:bold;color:#333">Service</td><td>${escapeHtml(service)}</td></tr>
      </table>
      <div style="margin-top:16px;padding:14px 16px;background:#f6f1e8;border-left:4px solid #d4a853">
        <p style="margin:0 0 6px;font-weight:bold;color:#333">Message</p>
        <p style="margin:0;white-space:pre-wrap">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("Resend error:", res.status, detail);
      return NextResponse.json(
        {
          ok: false,
          error:
            "We couldn't send your enquiry right now. Please try again, or contact us directly by phone or WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form delivery error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't send your enquiry right now. Please try again, or contact us directly by phone or WhatsApp.",
      },
      { status: 500 }
    );
  }
}
