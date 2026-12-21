"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  company: string; // honeypot
};

const initial: FormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  company: "",
};

const serviceOptions = [
  "General Enquiry",
  "Designing",
  "Printing",
  "Marketing",
  "Web Designing",
  "Logo / Branding",
  "Offset Printing",
  "Flex / Large Format Printing",
  "Boxes & Packaging",
  "Visiting Cards / Stationery",
  "Social Media Marketing",
  "Other",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({
  defaultService = "",
  compact = false,
}: {
  defaultService?: string;
  compact?: boolean;
}) {
  const [data, setData] = useState<FormData>({ ...initial, service: defaultService });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  function validate() {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (data.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!EMAIL_RE.test(data.email.trim())) e.email = "Please enter a valid email address.";
    if (data.phone.trim().length < 7) e.phone = "Please enter a valid phone number.";
    if (!data.service) e.service = "Please select a service.";
    if (data.message.trim().length < 10) e.message = "Please enter a message (at least 10 characters).";
    return e;
  }

  function onChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");
    const eMap = validate();
    setErrors(eMap);
    if (Object.keys(eMap).length > 0) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload.ok) {
        if (payload.errors) setErrors(payload.errors);
        setServerError(
          payload.error || "Something went wrong. Please try again or contact us directly."
        );
        setStatus("error");
        return;
      }
      setStatus("success");
      setData(initial);
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-[#1A2A4A] bg-[#1A2A4A]/10 p-8 sm:p-10 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1A2A4A] text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-3xl text-[#28251F]">Enquiry Received</h3>
        <p className="mt-3 text-[15px] leading-7 text-[#59554D] max-w-md mx-auto">
          Thank you for contacting Noman Brothers. We have received your message and will
          get back to you as soon as possible.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setServerError("");
          }}
          className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#1A2A4A] hover:text-[#1A2A4A] transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Honeypot */}
      <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" value={data.company} onChange={onChange} />
        </label>
      </div>

      <div className={compact ? "space-y-5" : "grid gap-5 sm:grid-cols-2"}>
        <div>
          <label htmlFor="name" className="field-label">Full Name <span className="text-[#1A2A4A]">*</span></label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={data.name}
            onChange={onChange}
            className={`field-input ${errors.name ? "error" : ""}`}
            placeholder="Your full name"
          />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email Address <span className="text-[#1A2A4A]">*</span></label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={data.email}
            onChange={onChange}
            className={`field-input ${errors.email ? "error" : ""}`}
            placeholder="you@example.com"
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
      </div>

      <div className={compact ? "space-y-5" : "grid gap-5 sm:grid-cols-2"}>
        <div>
          <label htmlFor="phone" className="field-label">Phone Number <span className="text-[#1A2A4A]">*</span></label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={data.phone}
            onChange={onChange}
            className={`field-input ${errors.phone ? "error" : ""}`}
            placeholder="+92 xxx xxxxxxx"
          />
          {errors.phone && <p className="field-error">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="service" className="field-label">Service Required <span className="text-[#1A2A4A]">*</span></label>
          <select
            id="service"
            name="service"
            required
            value={data.service}
            onChange={onChange}
            className={`field-input ${errors.service ? "error" : ""} ${!data.service ? "text-[#6B665D]" : "text-[#28251F]"}`}
          >
            <option value="" className="bg-[#FAF8F3] text-[#28251F]">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s} className="bg-[#FAF8F3] text-[#28251F]">
                {s}
              </option>
            ))}
          </select>
          {errors.service && <p className="field-error">{errors.service}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="field-label">Message <span className="text-[#1A2A4A]">*</span></label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={data.message}
          onChange={onChange}
          className={`field-input resize-y min-h-[140px] ${errors.message ? "error" : ""}`}
          placeholder="Tell us about your project or requirement..."
        />
        {errors.message && <p className="field-error">{errors.message}</p>}
      </div>

      {status === "error" && serverError && (
        <div className="flex items-start gap-3 border border-red-500/30 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-none" />
          <p>{serverError}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-gold w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Enquiry...
          </>
        ) : (
          <>
            Send Enquiry
            <Send className="h-4 w-4" />
          </>
        )}
      </button>

      <p className="text-xs leading-6 text-[#59554D]">
        By submitting this form, you agree to be contacted by Noman Brothers regarding your enquiry.
      </p>
    </form>
  );
}
