import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { Reveal } from "@/components/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore Noman Brothers project portfolio — printing, packaging, branding, graphic design, and marketing materials crafted with quality and care.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Our Projects"
        title={
          <>
            Crafted with care.{" "}
            <span className="gold-accent italic">Built to impress.</span>
          </>
        }
        description="A look at the kind of work we do—from print and packaging to branding and marketing materials. Every project reflects our commitment to quality."
        image="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=1800&auto=format&fit=crop"
      />

      <section className="bg-navy py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-4">
              <p className="section-kicker">Portfolio</p>
              <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-cream sm:text-4xl lg:text-5xl text-balance">
                A showcase of{" "}
                <span className="gold-accent italic">our work.</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-cream/65">
                Browse by category to see examples of our printing, design, branding, and
                marketing work. This gallery is ready to be updated with genuine Noman Brothers projects.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <ProjectsGallery />
          </div>

          <p className="mt-10 text-xs leading-6 text-cream/35 border-t border-white/10 pt-6">
            Note: The images shown in this portfolio are sample visuals used as placeholders. They can be replaced with genuine Noman Brothers project photographs at any time.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#070b14] py-20 sm:py-24 border-t border-white/5">
        <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker">Start Your Project</p>
              <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-cream sm:text-4xl lg:text-5xl text-balance">
                Want results like these for{" "}
                <span className="gold-accent italic">your business?</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-cream/65">
                Share your requirement with us and we&apos;ll help you create something professional, polished, and effective.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <WhatsAppButton
                message="Hello Noman Brothers, I saw your projects and would like to discuss a similar project."
                label="Discuss a Project"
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
