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
import { site } from "@/lib/site";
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
      <section className="relative overflow-hidden bg-[#0F2342] pt-20">
        <div className="mx-auto grid max-w-[1600px] lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_1fr]">
          {/* Left: copy on deep navy */}
          <div className="relative flex items-center bg-[#0F2342]">
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #FFFFFF 1px, transparent 0)", backgroundSize: "28px 28px" }} />
            <div className="absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-r from-transparent to-[#0F2342] lg:block" />
            <div className="relative w-full px-6 py-16 sm:px-10 sm:py-20 lg:px-14 xl:px-18 xl:py-24">
              <Reveal>
                <p className="inline-flex items-center gap-4 font-display text-[15px] sm:text-[17px] font-medium tracking-[0.18em] uppercase text-[#D99B26]">
                  <span className="inline-block h-px w-10 bg-[#D99B26]" />
                  Welcome to Noman Brothers
                  <span className="hidden sm:inline-block h-px w-10 bg-[#D99B26]" />
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <h1 className="mt-8 font-display text-[2.35rem] font-medium leading-[1.08] tracking-[-0.02em] text-white min-[400px]:text-[2.8rem] sm:text-5xl sm:leading-[1.04] lg:text-[3.5rem] xl:text-[4.5rem]">
                  <span className="block text-white">Complete Printing</span>
                  <span className="block mt-2 text-[#D99B26] font-signature not-italic text-[1.15em] leading-[1.1]">Solutions for</span>
                  <span className="block mt-1 text-white">Your Business.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.22}>
                <p className="mt-8 max-w-xl text-base leading-8 text-[#CBD5E1] sm:text-[17px]">
                  From creative design and professional printing to powerful
                  marketing solutions, Noman Brothers brings your business ideas
                  to life with quality, care, and a premium finish.
                </p>
              </Reveal>

              <Reveal delay={0.32}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-[#D99B26] px-8 py-4 text-[13px] font-semibold tracking-[0.03em] text-[#0F2342] transition-all duration-300 hover:bg-[#E6AA3A] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,0,0,0.25)]"
                  >
                    Get a Free Quote
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/designing"
                    className="inline-flex items-center justify-center gap-2 border border-white/35 px-8 py-4 text-[13px] font-semibold tracking-[0.03em] text-white transition-all duration-300 hover:border-[#D99B26] hover:text-[#D99B26] hover:bg-white/[0.04] hover:-translate-y-0.5"
                  >
                    Explore Services
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.42}>
                <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-8 text-sm text-[#CBD5E1]">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
                    <span>Designing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
                    <span>Printing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D99B26]" />
                    <span>Marketing</span>
                  </div>
                  <div className="hidden sm:block h-4 w-px bg-white/20" />
                  <div className="text-[#CBD5E1]/85">Based in Karachi, Pakistan</div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right: image */}
          <div className="relative min-h-[60vh] sm:min-h-[65vh] lg:min-h-full bg-[#0F2342] flex items-center justify-center p-6 sm:p-10">
            <Image
              src="/images/printing-2.webp"
              alt="Professional printing services by Noman Brothers"
              width={260}
              height={280}
              priority
              fetchPriority="high"
              quality={100}
              className="h-auto w-full max-w-[420px] object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
              sizes="(max-width: 1024px) 80vw, 420px"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F2342]/35 via-transparent to-transparent lg:from-[#0F2342]/20" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F2342]/20 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8">
              <div className="inline-flex items-center gap-3 rounded-sm border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
                <span className="inline-block h-2 w-2 rounded-full bg-[#D99B26]" />
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white">
                  High-Precision Offset &amp; Digital Printing
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TRUST STRIP ==================== */}
      <section className="bg-white border-y border-[#E8E1D5]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 py-6 sm:py-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-[#59554D]">
              <span className="font-semibold text-[#0F2342]">Trusted business printing partner in Karachi</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {[
                "In-House Design, Print & Marketing",
                "Offset & Digital Printing",
                "Custom Business Solutions",
                "Quality-Focused Service",
              ].map((item, i) => (
                <span key={item} className="inline-flex items-center gap-3 text-[13px] text-[#59554D]">
                  {i > 0 && <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-[#D99B26]" />}
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FEATURE STRIP ==================== */}
      <section className="relative bg-[#FAF8F3]">
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid gap-px bg-[#E8E1D5] sm:grid-cols-2 xl:grid-cols-4 border border-[#E8E1D5] shadow-[0_16px_40px_-24px_rgba(0,0,0,0.25)]">
            {featureCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={0.1 * i} y={24} className="h-full">
                  <div className="group relative h-full bg-[#F1EBDD] p-7 lg:p-8 transition-all duration-300 hover:bg-[#FAF8F3]">
                    <div className="absolute top-0 left-0 h-px w-0 bg-[#1A2A4A] transition-all duration-500 group-hover:w-full" />
                    <div className="flex items-start justify-between gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center border border-[#E8E1D5] bg-[#FAF8F3] text-[#59554D]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-3xl text-[#B8B1A3] group-hover:text-[#1A2A4A] transition-colors">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl text-[#28251F] group-hover:text-[#1A2A4A] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#59554D]">{card.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>


      {/* ==================== ABOUT (COMBINED) ==================== */}
      <section className="section-accent bg-[#FAF8F3] py-20 sm:py-24 lg:py-28">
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
                <div className="absolute -top-3 -left-2 h-20 w-20 border-l border-t border-[#1A2A4A]/40 sm:-top-4 sm:-left-4 sm:h-24 sm:w-24" />
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="lg:pl-4">
                <p className="section-kicker">About Noman Brothers</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                  Design, print, and marketing{" "}
                  <span className="gold-accent font-signature not-italic">under one roof.</span>
                </h2>
                <p className="mt-6 max-w-xl text-base leading-8 text-[#59554D]">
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
      <section className="section-accent bg-[#F1EBDD] py-20 sm:py-24 lg:py-28 border-y border-[#E8E1D5]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="section-kicker">What We Do</p>
              <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                Three divisions.{" "}
                <span className="gold-accent font-signature not-italic">One complete solution.</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-[#59554D]">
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
                  className="group surface-shadow relative flex h-full flex-col overflow-hidden border border-[#E8E1D5] bg-white transition-all duration-500 hover:border-[#1A2A4A] hover:-translate-y-1"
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
                    <p className="mt-4 text-[15px] leading-7 text-[#59554D] flex-1">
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
      <section className="section-accent bg-[#FAF8F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="section-kicker">Featured Services</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                  Quality work for{" "}
                  <span className="gold-accent font-signature not-italic">every business need.</span>
                </h2>
                <p className="mt-6 text-base leading-8 text-[#59554D]">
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
                  className="group surface-shadow flex h-full flex-col border border-[#E8E1D5] bg-[#F1EBDD] overflow-hidden transition-all duration-300 hover:border-[#1A2A4A] hover:-translate-y-1"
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
                    <p className="mt-3 text-sm leading-7 text-[#59554D] flex-1">{item.desc}</p>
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
      <section className="section-accent bg-[#F1EBDD] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-2 items-center">
            <Reveal>
              <div>
                <p className="section-kicker">Why Choose Us</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                  Quality you can see.{" "}
                  <span className="gold-accent font-signature not-italic">Service you can trust.</span>
                </h2>
                <p className="mt-6 text-base leading-8 text-[#59554D] max-w-xl">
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
                        <p className="mt-2 text-sm leading-7 text-[#59554D]">{item.desc}</p>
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
                <div className="absolute -bottom-5 left-3 sm:-left-6 bg-[#F1EBDD] border border-[#E8E1D5] p-5 sm:p-7 shadow-xl max-w-[260px] sm:max-w-[280px]">
                  <p className="font-display text-xl sm:text-2xl text-[#28251F] leading-snug">
                    "Your idea, <span className="text-[#1A2A4A] font-signature not-italic">beautifully</span> brought to life."
                  </p>
                  <p className="mt-3 text-xs tracking-[0.18em] uppercase text-[#59554D]">Noman Brothers</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="section-accent relative overflow-hidden bg-[#FAF8F3] py-20 sm:py-24">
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
                <span className="gold-accent font-signature not-italic">ideas to life?</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-[#59554D]">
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

