import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Star, Clock, Zap, Award } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Noman Brothers, a Karachi-based creative, printing, and marketing company.",
  alternates: { canonical: "/about" },
};

const aboutPoints = [
  "Creative, brand-focused design",
  "Sharp, professional printing",
  "Marketing & promotion support",
  "Reliable, customer-first service",
];

const aboutIntroHeading = "Introduction & Services";
const aboutDealsHeading = "We deals in:";
const aboutIntroParagraphs = [
  "The name of NOMAN BROTHERS possess a great and distinctive reputation because we know the best way to serve our consumers.",
  "Our continuously serving for our consumers in the field of Printing as well as in Stationary & General Order Supplying.",
];
const aboutServicePoints = [
  "Designing, Offset printing, Computer printing, Screen printing, Foil printing",
  "Banners and promotional items printing, Shield printing, Panaflex & Neon Signs",
  "Supply all type of stationaries like Printer Papers, Printer Cartridges, NCR (Not Carbon Required) Papers, Carbon Papers, Files, Rough Pads, Pen, Fax Rolls",
  "General items including Rubber Stamps & Flexo Stamps and many more........",
];
const missionHeading = "MISSION";
const missionIntro =
  "We shall together build NOMAN BROTHERS into a dynamic sound by :";
const missionPoints = [
  { text: "Maximum Satisfaction Of Customers", Icon: Star },
  { text: "In-Time Delivery", Icon: Clock },
  { text: "Provide Prompt Services", Icon: Zap },
  { text: "High Quality Goods", Icon: Award },
];
const missionClosing =
  "It would be a great pleasure for us to create a relationship with you. We are just a call away from you.";

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="About Us"
        title={
          <>
            About <span className="gold-accent font-signature not-italic">Noman Brothers</span>
          </>
        }
        description="A Karachi-based creative, printing, and marketing company helping businesses look professional."
        image="https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1800&auto=format&fit=crop"
      />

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
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div>
                <p className="section-kicker">Who We Are</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                  Design, print, and marketing{" "}
                  <span className="gold-accent font-signature not-italic">under one roof.</span>
                </h2>
                <p className="mt-6 max-w-xl text-base leading-8 text-[#59554D]">
                  Based in Karachi, Noman Brothers helps businesses look professional
                  with thoughtful design, quality printing, and practical marketing
                  support—all delivered with care and reliable service.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {aboutPoints.map((item) => (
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

          <div className="mt-16">
            <Reveal>
              <div>
                <p className="section-kicker">Our Services</p>
                <h2 className="mt-4 font-display text-[2rem] font-medium tracking-tight text-[#28251F] sm:text-3xl">
                  {aboutIntroHeading}
                </h2>
              </div>
            </Reveal>

            <div className="article-body mt-6 max-w-3xl">
              {aboutIntroParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <Reveal delay={0.1}>
              <h3 className="mt-10 font-display text-[1.5rem] font-medium tracking-tight text-[#28251F]">
                {aboutDealsHeading}
              </h3>
            </Reveal>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {aboutServicePoints.map((point, index) => (
                <li key={index} className="h-full">
                  <Reveal delay={0.1 * index} className="h-full">
                    <div className="group relative flex h-full flex-col overflow-hidden border border-[#E8E1D5] bg-[#F1EBDD] p-6 transition-all duration-300 hover:border-[#1A2A4A] hover:-translate-y-1">
                      <div className="absolute top-0 left-0 h-px w-0 bg-[#1A2A4A] transition-all duration-500 group-hover:w-full" />
                      <p className="mt-4 text-[15px] leading-7 text-[#28251F]">{point}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="mt-16">
              <Reveal>
                <div>
                  <p className="section-kicker">Our Mission</p>
                  <h2 className="mt-4 font-display text-[2rem] font-medium tracking-tight text-[#28251F] sm:text-3xl">
                    {missionHeading}
                  </h2>
                </div>
              </Reveal>

              <div className="article-body mt-6 max-w-3xl">
                <p>{missionIntro}</p>
              </div>

              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {missionPoints.map(({ text, Icon }, index) => (
                  <li key={text} className="h-full">
                    <Reveal delay={0.1 * index} className="h-full">
                      <div className="group relative flex h-full flex-col overflow-hidden border border-[#E8E1D5] bg-[#F1EBDD] p-6 transition-all duration-300 hover:border-[#1A2A4A] hover:-translate-y-1">
                        <div className="absolute top-0 left-0 h-px w-0 bg-[#1A2A4A] transition-all duration-500 group-hover:w-full" />
                        <div className="flex items-start gap-4">
                          <div className="inline-flex h-11 w-11 flex-none items-center justify-center border border-[#1A2A4A] bg-[#1A2A4A]/10 text-[#1A2A4A]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <p className="mt-1 text-[15px] leading-7 text-[#28251F]">{text}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>

              <Reveal delay={0.4}>
                <p className="mt-10 max-w-3xl text-[15px] leading-7 text-[#59554D]">
                  {missionClosing}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-accent bg-[#F1EBDD] py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-kicker">Visit Us</p>
            <h2 className="mt-4 font-display text-[2rem] font-medium tracking-tight text-[#28251F] sm:text-3xl">
              Karachi, Pakistan
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[#59554D]">
              {site.addressFull}
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[#59554D]">
              {site.email}
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[#59554D]">
              {site.phoneDisplay.join(" | ")}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
