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
        <div className="hero-overlay-strong absolute inset-0" />
      </div>
      <div className="grain absolute inset-0" />
      {/* Gradient keeps the copy readable while letting the image show through. */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF8F3] to-transparent" />
      <div
        className={`relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 ${
          compact ? "py-20 sm:py-24 lg:py-28" : "py-24 sm:py-28 lg:py-32"
        } ${align === "center" ? "text-center" : ""}`}
      >
        <div className={align === "center" ? "mx-auto max-w-3xl" : "max-w-3xl"}>
          <p className={`section-kicker ${align === "center" ? "justify-center" : ""}`}>
            {eyebrow}
          </p>
          <h1 className="mt-6 font-display text-[2.4rem] font-medium leading-[1.06] tracking-[-0.03em] text-[#28251F] min-[400px]:text-[3rem] sm:text-5xl sm:leading-[1.04] lg:text-[4.5rem] lg:leading-[1.04] xl:text-[5rem] text-balance">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#3F3B35] sm:text-[17px] sm:leading-8 text-pretty drop-shadow-[0_1px_1px_rgba(250,248,243,0.6)]">
            {description}
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-[#FAF8F3]" />
    </section>
  );
}
