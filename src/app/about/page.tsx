import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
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

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="About Us"
        title={
          <>
            About <span className="gold-accent italic">Noman Brothers</span>
          </>
        }
        description="A Karachi-based creative, printing, and marketing company helping businesses look professional."
        image="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=1800&auto=format&fit=crop"
      />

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
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div>
                <p className="section-kicker">Who We Are</p>
                <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                  Design, print, and marketing{" "}
                  <span className="gold-accent italic">under one roof.</span>
                </h2>
                <p className="mt-6 max-w-xl text-base leading-8 text-[#777168]">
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
        </div>
      </section>

      <section className="bg-[#F1EBDD] py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-kicker">Visit Us</p>
            <h2 className="mt-4 font-display text-[2rem] font-medium tracking-tight text-[#28251F] sm:text-3xl">
              Karachi, Pakistan
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[#777168]">
              {site.addressFull}
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[#777168]">
              {site.email}
            </p>
            <p className="mt-2 text-[15px] leading-7 text-[#777168]">
              {site.phoneDisplay.join(" | ")}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
