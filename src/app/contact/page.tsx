import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, ArrowUpRight, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Noman Brothers in Karachi for designing, printing, and marketing enquiries. Visit us at Pakistan Chowk or reach us by phone, WhatsApp, or email.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const defaultService = typeof service === "string" ? service : "";

  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s bring your{" "}
            <span className="gold-accent font-signature not-italic">ideas to life.</span>
          </>
        }
        description="Have a project in mind? Need a quote or some guidance? Reach out to Noman Brothers — we're here to help."
        image="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1800&auto=format&fit=crop"
      />

      <section className="section-accent bg-navy py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Contact details */}
            <div className="lg:col-span-5">
              <Reveal>
                <p className="section-kicker">Get In Touch</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                  We&apos;d love to hear{" "}
                  <span className="gold-accent font-signature not-italic">from you.</span>
                </h2>
                <p className="mt-6 text-base leading-8 text-[#59554D]">
                  Visit our office, give us a call, or send a message. Whether it&apos;s
                  a quick question or a full project brief, we&apos;re ready to assist.
                </p>
              </Reveal>

              <div className="mt-10 space-y-6">
                <Reveal delay={0.05}>
                  <div className="surface-shadow flex gap-4 border border-[#E8E1D5] bg-[#F1EBDD]/40 p-6">
                    <div className="flex h-11 w-11 flex-none items-center justify-center border border-[#1A2A4A] bg-[#1A2A4A]/10 text-[#1A2A4A]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold tracking-wide text-[#28251F]">Office Address</h3>
                      <p className="mt-2 text-[15px] leading-7 text-[#59554D]">
                        {site.addressLines.map((line, i) => (
                          <span key={i} className="block">{line}</span>
                        ))}
                      </p>
                      <a
                        href={site.mapDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#1A2A4A] hover:text-[#1A2A4A] transition-colors"
                      >
                        Get directions <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <div className="surface-shadow flex gap-4 border border-[#E8E1D5] bg-[#F1EBDD]/40 p-6">
                    <div className="flex h-11 w-11 flex-none items-center justify-center border border-[#1A2A4A] bg-[#1A2A4A]/10 text-[#1A2A4A]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold tracking-wide text-[#28251F]">Phone Numbers</h3>
                      <div className="mt-2 space-y-1.5">
                        {site.phoneDisplay.map((p, i) => (
                          <a
                            key={p}
                            href={`tel:${site.phoneTel[i]}`}
                            className="block text-[15px] text-[#59554D] hover:text-[#1A2A4A] transition-colors"
                          >
                            {p}
                            {i === 2 && <span className="ml-2 text-xs text-[#1A2A4A]">(Mobile / WhatsApp)</span>}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.15}>
                  <div className="surface-shadow flex gap-4 border border-[#E8E1D5] bg-[#F1EBDD]/40 p-6">
                    <div className="flex h-11 w-11 flex-none items-center justify-center border border-[#1A2A4A] bg-[#1A2A4A]/10 text-[#1A2A4A]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold tracking-wide text-[#28251F]">Email</h3>
                      <a
                        href={`mailto:${site.email}`}
                        className="mt-2 block text-[15px] text-[#59554D] hover:text-[#1A2A4A] transition-colors break-all"
                      >
                        {site.email}
                      </a>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.2}>
                  <div className="surface-shadow flex gap-4 border border-[#E8E1D5] bg-[#F1EBDD]/40 p-6">
                    <div className="flex h-11 w-11 flex-none items-center justify-center border border-[#1A2A4A] bg-[#1A2A4A]/10 text-[#1A2A4A]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold tracking-wide text-[#28251F]">Business Hours</h3>
                      <p className="mt-2 text-[15px] leading-7 text-[#59554D]">
                        Call or visit us for enquiries.
                        <span className="block text-[#59554D] text-sm mt-1">
                          Hours may vary — please call ahead to confirm availability.
                        </span>
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.25}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={whatsappLink("Hello Noman Brothers, I would like to enquire about your services.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#E8E1D5] bg-[#1A2A4A] px-7 py-3.5 text-[13px] font-semibold tracking-[0.03em] text-white shadow-[0_8px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:bg-[#1A2A4A] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.25)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                  <a
                    href={site.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    Facebook
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <div className="surface-shadow border border-[#E8E1D5] bg-[#F1EBDD]/40 p-7 sm:p-9 lg:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#1A2A4A]">Send an Enquiry</p>
                  <h2 className="mt-4 font-display text-[1.9rem] font-medium leading-[1.15] tracking-[-0.02em] text-[#28251F] sm:text-3xl">
                    Tell us about your project
                  </h2>
                  <p className="mt-3 text-[15px] leading-7 text-[#59554D]">
                    Fill in the details below and we&apos;ll get back to you. For a quick response, you can also message us on WhatsApp.
                  </p>
                  <div className="mt-8">
                    <ContactForm defaultService={defaultService} />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="section-accent bg-[#FAF8F3] border-t border-[#E8E1D5]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-kicker">Find Us</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl">
                  Visit our office in <span className="gold-accent font-signature not-italic">Karachi.</span>
                </h2>
                <p className="mt-4 text-[15px] leading-7 text-[#59554D] max-w-2xl">
                  {site.addressFull}
                </p>
              </div>
              <a
                href={site.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1A2A4A] hover:text-[#1A2A4A] transition-colors self-start"
              >
                Open in Google Maps <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 overflow-hidden border border-[#E8E1D5] bg-[#F1EBDD]">
              <div className="aspect-[16/9] md:aspect-[21/9] w-full">
                <iframe
                  title="Noman Brothers office location on Google Maps"
                  src={site.mapEmbedUrl}
                  className="h-full w-full grayscale-[20%] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
