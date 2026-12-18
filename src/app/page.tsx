import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Palette,
  Printer,
  Megaphone,
  Briefcase,
  CheckCircle2,
  Star,
} from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { sections } from "@/lib/services";
import { Reveal } from "@/components/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Noman Brothers is a Karachi-based designing, printing, and marketing company offering complete business solutions. From creative design to professional printing and marketing support.",
  alternates: { canonical: "/" },
};

const featureCards = [
  {
    icon: Palette,
    title: "Creative Excellence",
    description:
      "Thoughtful designs that give your brand a clear, confident, and memorable identity.",
  },
  {
    icon: Printer,
    title: "Professional Printing",
    description:
      "Sharp, high-quality printing with careful finishing for materials that represent your business well.",
  },
  {
    icon: Megaphone,
    title: "Complete Marketing",
    description:
      "Practical promotional support to help your business reach people and stay visible.",
  },
  {
    icon: Briefcase,
    title: "Business Solutions",
    description:
      "Design, print, and marketing handled under one roof for a smooth, reliable experience.",
  },
];

const trustItems = [
  "Creative Design",
  "Quality Printing",
  "Brand Promotion",
  "Business Materials",
  "Karachi, Pakistan",
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* ==================== HERO ==================== */}
      <section className="relative min-h-[100svh] overflow-hidden bg-[#FAF8F3] pt-20">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=75&w=1600&auto=format&fit=crop"
            alt="Commercial print production representing professional printing and branding work"
            fill
            priority
            fetchPriority="high"
            quality={68}
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* One even veil keeps the photograph cinematic without a hard panel. */}
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="grain absolute inset-0" />

        <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1400px] flex-col justify-center px-5 sm:px-6 lg:px-8 xl:px-10 py-16 lg:py-20">
          <div className="max-w-2xl">
            <Reveal>
              <p className="section-kicker">
                Welcome to {site.name}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-6 font-display text-[2.6rem] font-medium leading-[1.06] tracking-[-0.02em] text-[#28251F] sm:text-5xl sm:leading-[1.05] lg:text-[4.5rem] lg:leading-[1.04] xl:text-[5rem]">
                <span className="block">Complete Printing</span>
                <span className="block mt-1.5">
                  Solutions for{" "}
                  <span className="gold-accent italic">Your Business.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-7 max-w-xl text-base leading-8 text-[#777168] sm:text-[17px] sm:leading-8">
                From creative design and professional printing to powerful
                marketing solutions, Noman Brothers brings your business ideas
                to life with quality, care, and a premium finish.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/designing" className="btn-gold">
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-[#777168]">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#1A2A4A]" />
                  <span>Designing</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#1A2A4A]" />
                  <span>Printing</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#1A2A4A]" />
                  <span>Marketing</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-[#E8E1D5]" />
                <div className="text-[#777168]">Based in Karachi, Pakistan</div>
              </div>
            </Reveal>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3 text-[#777168]">
            <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
            <span className="h-10 w-px bg-[#E8E1D5]" />
          </div>
        </div>

        {/* Feature cards overlapping the hero bottom */}
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 pb-0">
          <div className="grid gap-px bg-[#E8E1D5] sm:grid-cols-2 xl:grid-cols-4 border border-[#E8E1D5] border-b-0">
            {featureCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={0.1 * i} y={24} className="h-full">
                  <div className="group relative h-full bg-[#F1EBDD] p-7 lg:p-8 transition-all duration-300 hover:bg-[#FAF8F3]">
                    <div className="absolute top-0 left-0 h-px w-0 bg-[#1A2A4A] transition-all duration-500 group-hover:w-full" />
                    <div className="flex items-start justify-between gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center border border-[#E8E1D5] bg-[#FAF8F3] text-[#777168]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-3xl text-[#E8E1D5] group-hover:text-[#1A2A4A] transition-colors">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl text-[#28251F] group-hover:text-[#1A2A4A] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#777168]">{card.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== TRUST STRIP ==================== */}
      <section className="bg-[#F1EBDD] border-y border-[#E8E1D5]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-[#777168] tracking-wide">
              <span className="text-[#1A2A4A] font-medium">Noman Brothers</span>
              <span className="mx-3 text-[#E8E1D5]">—</span>
              Complete creative, printing &amp; marketing solutions for your business
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {trustItems.map((item, i) => (
                <span key={item} className="inline-flex items-center gap-3 text-[13px] text-[#777168]">
                  {i > 0 && <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-[#1A2A4A]" />}
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ABOUT (COMBINED) ==================== */}
      <section className="bg-[#FAF8F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden border border-[#E8E1D5]">
                  <Image
                    src="/images/Printing image.jpg"
                    alt="Printing image by Noman Brothers"
                    fill
                    loading="lazy"
                    quality={70}
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F1EBDD]/55 via-transparent to-transparent" />
                </div>
                <div className="absolute -top-4 -left-4 h-24 w-24 border-l border-t border-[#1A2A4A]/40" />
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="lg:pl-4">
                <p className="section-kicker">About Noman Brothers</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                  Design, print, and marketing{" "}
                  <span className="gold-accent italic">under one roof.</span>
                </h2>
                <p className="mt-6 max-w-xl text-base leading-8 text-[#777168]">
                  Based in Karachi, Noman Brothers helps businesses look professional with
                  thoughtful design, quality printing, and practical marketing support—all
                  delivered with care and reliable service.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    "Creative, brand-focused design",
                    "Sharp, professional printing",
                    "Marketing & promotion support",
                    "Reliable, customer-first service",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-[#1A2A4A]" />
                      <span className="text-[15px] text-[#28251F]">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-9">
                  <Link href="/contact" className="btn-gold">
                    Get in Touch
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== THREE DIVISIONS ==================== */}
      <section className="bg-[#F1EBDD] py-20 sm:py-24 lg:py-28 border-y border-[#E8E1D5]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="section-kicker">What We Do</p>
              <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                Three divisions.{" "}
                <span className="gold-accent italic">One complete solution.</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-[#777168]">
                Everything your business needs to look its best—designed, printed, and
                promoted with a consistent standard of quality.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {sections.map((div, i) => (
              <Reveal key={div.id} delay={i * 0.1} className="h-full">
                <Link
                  href={`/${div.id}`}
                  className="group relative flex h-full flex-col overflow-hidden border border-[#E8E1D5] bg-white transition-all duration-500 hover:border-[#1A2A4A] hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={div.image}
                      alt={`${div.name} services by Noman Brothers`}
                      fill
                      className="object-cover img-zoom"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#F1EBDD] via-[#F1EBDD]/20 to-transparent" />
                    <div className="absolute top-5 left-5">
                      <span className="inline-flex bg-[#FAF8F3]/70 backdrop-blur-sm border border-[#E8E1D5] px-4 py-2 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#1A2A4A]">
                        {div.eyebrow}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-7 lg:p-8">
                    <h3 className="font-display text-3xl tracking-tight text-[#28251F] group-hover:text-[#1A2A4A] transition-colors duration-300">
                      {div.name}
                    </h3>
                    <p className="mt-4 text-[15px] leading-7 text-[#777168] flex-1">
                      {div.description}
                    </p>
                    <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#1A2A4A]">
                      Explore {div.name}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FEATURED SERVICES ==================== */}
      <section className="bg-[#FAF8F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="section-kicker">Featured Services</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                  Quality work for{" "}
                  <span className="gold-accent italic">every business need.</span>
                </h2>
                <p className="mt-6 text-base leading-8 text-[#777168]">
                  From everyday business stationery to large-format prints and digital
                  creatives, we deliver work that looks sharp and feels professional.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { title: "Offset Printing", desc: "Consistent, high-volume printing for sharp professional results.", image: "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=900&auto=format&fit=crop", href: "/printing", tag: "Printing" },
              { title: "Logo & Branding", desc: "Distinctive identities that make your business memorable.", image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=900&auto=format&fit=crop", href: "/designing", tag: "Designing" },
              { title: "Boxes & Packaging", desc: "Custom packaging that protects your product and elevates your brand.", image: "/images/Boxes.jpg", href: "/printing", tag: "Printing" },
              { title: "Social Media Marketing", desc: "Engaging creatives that keep your brand active and visible.", image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=900&auto=format&fit=crop", href: "/marketing", tag: "Marketing" },
            ].map((item) => (
              <Reveal key={item.title} delay={0.08} className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full flex-col border border-[#E8E1D5] bg-[#F1EBDD] overflow-hidden transition-all duration-300 hover:border-[#1A2A4A] hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover img-zoom"
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#F1EBDD]/80 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 bg-[#FAF8F3]/70 backdrop-blur-sm border border-[#E8E1D5] px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#1A2A4A]">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-2xl text-[#28251F] group-hover:text-[#1A2A4A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#777168] flex-1">{item.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#1A2A4A]">
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== WHY CHOOSE NB / VALUES ==================== */}
      <section className="bg-[#F1EBDD] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-2 items-center">
            <Reveal>
              <div>
                <p className="section-kicker">Why Choose Us</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                  Quality you can see.{" "}
                  <span className="gold-accent italic">Service you can trust.</span>
                </h2>
                <p className="mt-6 text-base leading-8 text-[#777168] max-w-xl">
                  We know how much your brand matters. That’s why we focus on the
                  details—from the first design concept to the final printed piece—so
                  your business always makes the right impression.
                </p>

                <div className="mt-10 space-y-6">
                  {[
                    { title: "One roof, complete solutions", desc: "Design, printing, and marketing handled together for consistency and convenience." },
                    { title: "Professional finishing", desc: "Clean, sharp, and carefully produced materials that reflect your business standards." },
                    { title: "Customer-focused approach", desc: "We listen to your requirements and help you choose what works best for your goals." },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4 border-b border-[#E8E1D5] pb-6 last:border-b-0 last:pb-0">
                      <div className="mt-1 flex h-10 w-10 flex-none items-center justify-center border border-[#1A2A4A] bg-[#1A2A4A]/10 text-[#1A2A4A]">
                        <Star className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-[#28251F]">{item.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-[#777168]">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="relative">
                <div className="relative aspect-[5/4] overflow-hidden border border-[#E8E1D5]">
                  <Image
                    src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=75&w=1000&auto=format&fit=crop"
                    alt="Premium printed marketing materials"
                    fill
                    loading="lazy"
                    quality={70}
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#F1EBDD]/50 to-transparent" />
                </div>
                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-[#F1EBDD] border border-[#E8E1D5] p-6 sm:p-7 shadow-xl max-w-[280px]">
                  <p className="font-display text-2xl text-[#28251F] leading-snug">
                    “Your idea, <span className="text-[#1A2A4A] italic">beautifully</span> brought to life.”
                  </p>
                  <p className="mt-3 text-xs tracking-[0.18em] uppercase text-[#777168]">Noman Brothers</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== OUR CLIENTS ==================== */}
      <section className="bg-[#F1EBDD] py-20 sm:py-24 lg:py-28 border-y border-[#E8E1D5]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="section-kicker">Our Clients</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                  Trusted by businesses{" "}
                  <span className="gold-accent italic">across Karachi.</span>
                </h2>
                <p className="mt-6 text-base leading-8 text-[#777168]">
                  From local shops to growing brands, Noman Brothers works with a
                  range of businesses that rely on our design, print, and marketing
                  support.
                </p>
              </div>
            </div>
          </Reveal>
          <p className="mt-10 text-sm text-[#777168]">
            Client logos and names will be displayed here as they become available.
          </p>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="relative overflow-hidden bg-[#FAF8F3] py-20 sm:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=70&w=1400&auto=format&fit=crop"
            alt=""
            fill
            loading="lazy"
            quality={60}
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="hero-overlay-strong absolute inset-0" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-[#E8E1D5]" />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker">Let&apos;s Work Together</p>
              <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                Ready to bring your{" "}
                <span className="gold-accent italic">ideas to life?</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-[#777168]">
                Tell us what you need—design, printing, marketing, or a complete package.
                We&apos;ll help you find the right solution for your business.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <WhatsAppButton
                message="Hello Noman Brothers, I would like to enquire about your services."
                label="Enquire on WhatsApp"
                variant="green"
              />
              <Link href="/contact" className="btn-outline">
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
