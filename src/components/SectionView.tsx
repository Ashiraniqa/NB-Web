import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { Palette, Printer, Megaphone } from "lucide-react";
import type { ServiceSection } from "@/lib/services";

const categoryIcons: Record<string, typeof Palette> = {
  "web-designing": Palette,
  "graphic-designing": Palette,
  "offset-printing": Printer,
  "digital-printing": Printer,
  "social-media-marketing": Megaphone,
  "whatsapp-marketing": Megaphone,
};

export function SectionView({ section }: { section: ServiceSection }) {
  return (
    <>
      {section.categories.map((category) => {
        const Icon = categoryIcons[category.id] ?? Palette;
        return (
          <section
            key={category.id}
            id={category.id}
            className="scroll-mt-24 py-14 sm:py-16 lg:py-20 border-y border-[#E8E1D5] section-accent"
          >
            <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
              <Reveal>
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-11 w-11 flex-none items-center justify-center border border-[#1A2A4A] bg-[#1A2A4A]/10 text-[#1A2A4A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-[2rem] font-medium tracking-tight text-[#28251F] sm:text-3xl">
                    {category.name}
                  </h2>
                </div>
              </Reveal>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {category.items.map((item, i) => (
                  <Reveal key={item.title} delay={Math.min(i * 0.04, 0.3)} className="h-full">
                    <ServiceCard
                      title={item.title}
                      description={item.description}
                      image={item.image}
                      division={section.name}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
