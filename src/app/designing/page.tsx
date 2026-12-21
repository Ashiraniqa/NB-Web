import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionView } from "@/components/SectionView";
import { sections } from "@/lib/services";
import { WhatsAppButton } from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Designing",
  description:
    "Web Designing and Graphic Designing services by Noman Brothers: websites, web pages, domain, hosting, portfolio, magazine, logo, and branding.",
  alternates: { canonical: "/designing" },
};

const designing = sections.find((s) => s.id === "designing")!;

export default function DesigningPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Designing"
        title={
          <>
            Designing <span className="gold-accent font-signature not-italic">Services.</span>
          </>
        }
        description={designing.description}
        image="https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1800&auto=format&fit=crop"
      />

      <SectionView section={designing} />

      {/* CTA */}
      <section className="section-accent relative overflow-hidden bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker">Need a Design?</p>
              <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                Tell us what you need.{" "}
                <span className="gold-accent font-signature not-italic">We&apos;ll handle the rest.</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-[#59554D]">
                Not sure which design service is right for your project? Get in touch
                and our team will guide you to the best option.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <WhatsAppButton
                message="Hello Noman Brothers, I would like to enquire about your designing services."
                label="Enquire on WhatsApp"
                variant="green"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
