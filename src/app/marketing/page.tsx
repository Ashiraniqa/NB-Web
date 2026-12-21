import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionView } from "@/components/SectionView";
import { sections } from "@/lib/services";
import { WhatsAppButton } from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Marketing",
  description:
    "Social Media Marketing and WhatsApp Marketing services by Noman Brothers: Facebook, Instagram, TikTok, posts, reels, software, data, and training.",
  alternates: { canonical: "/marketing" },
};

const marketing = sections.find((s) => s.id === "marketing")!;

export default function MarketingPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Marketing"
        title={
          <>
            Marketing <span className="gold-accent font-signature not-italic">Services.</span>
          </>
        }
        description={marketing.description}
        image="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1800&auto=format&fit=crop"
      />

      <SectionView section={marketing} />

      {/* CTA */}
      <section className="section-accent relative overflow-hidden bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker">Need Marketing?</p>
              <h2 className="mt-6 font-display text-[2.2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#28251F] sm:text-4xl lg:text-5xl text-balance">
                Tell us what you need.{" "}
                <span className="gold-accent font-signature not-italic">We&apos;ll handle the rest.</span>
              </h2>
              <p className="mt-6 text-base leading-8 text-[#59554D]">
                Not sure which marketing service is right for your project? Get in
                touch and our team will guide you to the best option.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <WhatsAppButton
                message="Hello Noman Brothers, I would like to enquire about your marketing services."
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
