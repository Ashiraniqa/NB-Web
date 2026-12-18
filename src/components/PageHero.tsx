import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  align?: "left" | "center";
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  align = "left",
  compact = false,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F3] pt-20">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          fetchPriority="high"
          quality={68}
          className="object-cover"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>
      <div className="grain absolute inset-0" />
      <div
        className={`relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 ${
          compact ? "py-20 sm:py-24 lg:py-28" : "py-24 sm:py-28 lg:py-32"
        } ${align === "center" ? "text-center" : ""}`}
      >
        <div className={align === "center" ? "mx-auto max-w-3xl" : "max-w-3xl"}>
          <p className={`section-kicker ${align === "center" ? "justify-center" : ""}`}>
            {eyebrow}
          </p>
          <h1 className="mt-6 font-display text-[2.6rem] font-medium leading-[1.06] tracking-[-0.02em] text-[#28251F] sm:text-5xl sm:leading-[1.05] lg:text-[4.5rem] lg:leading-[1.04] xl:text-[5rem] text-balance">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#777168] sm:text-[17px] sm:leading-8 text-pretty">
            {description}
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-[#FAF8F3]" />
    </section>
  );
}
