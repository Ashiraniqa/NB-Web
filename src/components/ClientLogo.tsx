import Image from "next/image";

type ClientLogoProps = {
  name: string;
  logo?: string;
  className?: string;
  logoClassName?: string;
};

function initials(name: string) {
  const parts = name
    .replace(/[^A-Za-z0-9&\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const letters = parts.slice(0, 3).map((p) => p[0]?.toUpperCase() ?? "");
  return letters.join("");
}

export function ClientLogo({ name, logo, className = "", logoClassName = "" }: ClientLogoProps) {
  if (!logo) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        aria-label={name}
        title={name}
      >
        <span className="font-display text-sm font-semibold tracking-[0.18em] text-[#1A2A4A] uppercase text-center leading-snug px-4">
          {initials(name)}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center ${className}`} aria-label={name} title={name}>
      <div className={logoClassName ? `relative ${logoClassName}` : "relative h-[82%] w-[88%]"}>
        <Image
          src={logo}
          alt={name}
          fill
          unoptimized={logo.endsWith(".svg") || logo.endsWith(".gif") || logo.endsWith(".png") || logo.endsWith(".webp")}
          className="object-contain"
          sizes="(max-width: 640px) 40vw, 180px"
        />
      </div>
    </div>
  );
}
