import Image from "next/image";

type ClientLogoProps = {
  name: string;
  logo?: string;
  className?: string;
};

function initials(name: string) {
  const parts = name
    .replace(/[^A-Za-z0-9&\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const letters = parts.slice(0, 3).map((p) => p[0]?.toUpperCase() ?? "");
  return letters.join("");
}

export function ClientLogo({ name, logo, className = "" }: ClientLogoProps) {
  if (!logo) {
    return (
      <div
        className={`flex items-center justify-center border border-[#D6CEBF] bg-[#FAF8F3] px-4 ${className}`}
        aria-label={name}
        title={name}
      >
        <div className="text-center">
          <p className="font-display text-[13px] font-medium leading-tight tracking-[0.08em] text-[#1A2A4A] uppercase">
            {name}
          </p>
          <p className="mt-1 text-[9px] tracking-[0.28em] uppercase text-[#6A665E]">
            {initials(name)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={logo}
        alt={name}
        fill
        unoptimized={logo.endsWith(".svg") || logo.endsWith(".gif")}
        className="object-contain img-zoom"
        sizes="160px"
      />
    </div>
  );
}
