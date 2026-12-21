import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ClientLogoMarquee } from "@/components/ClientLogoMarquee";
import { ClientLogo } from "@/components/ClientLogo";
import { clients } from "@/lib/clients";

export const metadata: Metadata = {
  title: "Our Clients",
  description:
    "Our clients: a selection of companies we partner with in design, printing, and marketing.",
  alternates: { canonical: "/clients" },
};

export default function ClientsPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Our Clients"
        title="OUR CLIENTS"
        description="Building Business Relationships Through Quality and Trust."
        image="https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1800&auto=format&fit=crop"
      />

      {/* ==================== CLIENT LOGO SHOWCASE ==================== */}
      <section className="section-accent bg-[#F1EBDD] py-16 sm:py-20 lg:py-24 border-y border-[#E8E1D5]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="section-kicker">Our Clients</p>
              <h2 className="mt-4 font-display text-[2rem] font-medium tracking-tight text-[#28251F] sm:text-3xl">
                A Selection of <span className="gold-accent font-signature not-italic">Trusted Names</span>
              </h2>
              <p className="mt-4 text-base leading-8 text-[#59554D]">
                A continuous showcase of the companies we partner with across design,
                printing, and marketing.
              </p>
            </div>
          </Reveal>
          <div className="mt-12">
            <ClientLogoMarquee />
          </div>
        </div>
      </section>

      {/* ==================== OUR VALUED CUSTOMERS ==================== */}
      <section className="section-accent bg-[#FAF8F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="section-kicker">Our Clients</p>
              <h2 className="mt-4 font-display text-[2rem] font-medium tracking-tight text-[#28251F] sm:text-3xl">
                OUR VALUED CUSTOMERS
              </h2>
              <p className="mt-4 text-base leading-8 text-[#59554D]">
                The companies we build lasting relationships with across design, printing, and marketing.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clients.map((client, index) => (
              <Reveal key={client.name} delay={0.1 * (index % 3)} className="h-full">
                <div className="group surface-shadow relative flex h-full flex-col border border-[#E8E1D5] bg-[#F1EBDD] p-7 transition-all duration-300 hover:border-[#1A2A4A] hover:-translate-y-1">
                  <div className="absolute top-0 left-0 h-px w-0 bg-[#1A2A4A] transition-all duration-500 group-hover:w-full" />
                  <ClientLogo name={client.name} logo={client.logo} className="h-16 w-full" />
                  <h3 className="mt-5 font-display text-2xl text-[#28251F] group-hover:text-[#1A2A4A] transition-colors">
                    {client.name}
                  </h3>
                  {client.contact ? (
                    <p className="mt-4 text-sm leading-7 text-[#59554D] whitespace-pre-line">
                      {client.contact}
                    </p>
                  ) : (
                    <p className="mt-4 text-sm leading-7 text-[#59554D]">
                      Trusted client partner.
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
