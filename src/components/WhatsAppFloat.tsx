import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello Noman Brothers, I would like to enquire about your services.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Noman Brothers on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_28px_rgba(0,0,0,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-2"
    >
      <MessageCircle className="h-7 w-7" fill="currentColor" strokeWidth={1.5} />
      <span className="sr-only">WhatsApp</span>
    </a>
  );
}

export function WhatsAppButton({
  message,
  label = "Chat on WhatsApp",
  className = "",
  variant = "gold",
}: {
  message: string;
  label?: string;
  className?: string;
  variant?: "gold" | "outline" | "green";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[13px] font-semibold tracking-[0.03em] transition-all duration-300 hover:-translate-y-0.5";
  const styles = {
    gold: "bg-gold text-[#0b1220] hover:bg-gold-2 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)]",
    outline: "border border-white/20 text-cream hover:border-gold/50 hover:text-gold-2 hover:bg-white/[0.04]",
    green: "bg-[#25D366] text-white hover:bg-[#1fb85a] hover:shadow-[0_8px_20px_rgba(0,0,0,0.25)]",
  };
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles[variant]} ${className}`}
    >
      <MessageCircle className="h-4.5 w-4.5" />
      {label}
    </a>
  );
}
