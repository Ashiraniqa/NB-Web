import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Palette, Printer, Megaphone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatsAppButton } from "@/components/WhatsAppFloat";
import { divisions } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Noman Brothers services across Designing, Printing, and Marketing. From logos and branding to offset printing, packaging, banners, and social media marketing in Karachi.",
  alternates: { canonical: "/services" },
};

const icons = {
  designing: Palette,
  printing: Printer,
  marketing: Megaphone,
} as const;

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Complete solutions for{" "}
            <span className="gold-accent italic">every business need.</span>
          </>
        }
        description="From creative design and professional printing to marketing support, Noman Brothers delivers quality services that help your business stand out."
        image="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=1800&auto=format&fit=crop"
      />

      {/* Overview */}
      <section className="bg-navy border-b border-white/5">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 py-10">
          <div className="grid gap-4 md:grid-cols-3">
            {divisions.map((d) => {
              const Icon = icons[d.id];
              return (
                <a
                  key={d.id}
                  href={`#${d.id}`}
                  className="group flex items-center gap-4 border border-white/10 bg-[#ffb27d]/40 p-5 transition-all duration-300 hover:border-gold/30 hover:bg-[#ffb27d]/70"
                >
                  <div className="inline-flex h-11 w-11 flex-none items-center justify-center border border-gold/25 bg-gold/[0.07] text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xl text-cream group-hover:text-gold transition-colors">{d.name}</p>
                    <p className="text-xs text-cream/45 mt-0.5">{d.items.length} services</p>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 text-cream/30 group-hover:text-gold transition-colors" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Divisions */}
      {divisions.map((division, index) => {
        const Icon = icons[division.id];
        const isAlt = index % 2 === 1;
        return (
          <section
            key={division.id}
            id={division.id}
            className={`py-20 sm:py-24 lg:py-28 scroll-mt-24 ${isAlt ? "bg-[#ff9e4a] border-y border-white/5" : "bg-navy"}`}
          >
            <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
              <Reveal>
                <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center border border-gold/25 bg-gold/[0.07] text-gold">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="section-kicker mb-0 before:hidden">{division.eyebrow}</p>
                    </div>
                    <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-cream sm:text-4xl lg:text-5xl">
                      {division.name}
                      <span className="gold-accent italic"> Services.</span>
                    </h2>
                    <p className="mt-6 text-base leading-8 text-cream/65">{division.description}</p>
                  </div>
                  <div className="hidden lg:block">
                    <span className="font-display text-7xl text-white/[0.04]">0{index + 1}</span>
                  </div>
                </div>
              </Reveal>

              <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {division.items.map((item, i) => (
                  <Reveal key={item.title} delay={Math.min(i * 0.04, 0.3)} className="h-full">
                    <ServiceCard
                      title={item.title}
                      description={item.description}
                      image={item.image}
                      division={division.name}
                    />
                  </Reveal>
                ))}
              </div>

              {division.note && (
                <Reveal>
                  <p className="mt-10 border-l-2 border-gold/40 pl-4 text-sm leading-7 text-cream/50 max-w-3xl">
                    <span className="text-gold/80 font-medium">Note: </span>
                    {division.note}
                  </p>
                </Reveal>
              )}
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#ff9e4a] py-20 sm:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=70&w=1400&auto=format&fit=crop"
            alt=""
            fill
            loading="lazy"
            quality={60}
            className="object-cover opacity-15"
            sizes="100vw"
          />
          <div className="hero-overlay-strong absolute inset-0" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker">Need a Custom Solution?</p>
              <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-cream sm:text-4xl lg:text-5xl text-balance">
                Tell us what you need.{" "}
                <span className="gold-accent italic">We&apos;ll handle the rest.</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-cream/65">
                Not sure which service is right for your project? Get in touch and our team will guide you to the best option.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <WhatsAppButton
                message="Hello Noman Brothers, I would like to enquire about your services. Please guide me."
                label="Enquire on WhatsApp"
                variant="green"
              />
              <Link href="/contact" className="btn-outline">
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
