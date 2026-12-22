import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export type ClientItem = {
  name: string;
  logo?: string;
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

export function ClientLogos({ clients }: { clients: ClientItem[] }) {
  if (!clients || clients.length === 0) {
    return (
      <div className="border border-[#E8E1D5] bg-[#FAF8F3] p-10 text-center">
        <p className="text-[15px] leading-7 text-[#59554D]">Our valued clients</p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
      {clients.map((client, index) => (
        <li key={client.name} className="h-full">
          <Reveal delay={0.04 * (index % 10)} className="h-full">
            <div className="group surface-shadow relative flex h-full min-h-[170px] items-center justify-center overflow-hidden border border-[#E8E1D5] bg-[#FAF8F3] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#1A2A4A] sm:p-6">
              <div className="absolute top-0 left-0 h-px w-0 bg-[#1A2A4A] transition-all duration-500 group-hover:w-full" />
              {client.logo ? (
                <div className="relative flex h-28 w-full items-center justify-center sm:h-32">
                  <div className={client.logoClassName ? `relative ${client.logoClassName}` : "relative h-[82%] w-[88%]"}>
                    <Image
                      src={client.logo}
                      alt={`${client.name} logo`}
                      fill
                      unoptimized={client.logo.endsWith(".svg") || client.logo.endsWith(".gif") || client.logo.endsWith(".png") || client.logo.endsWith(".webp")}
                      className="object-contain"
                      sizes="(max-width: 640px) 45vw, (max-width: 768px) 30vw, (max-width: 1280px) 22vw, 18vw"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex h-24 w-full items-center justify-center sm:h-28">
                  <div className="flex h-full w-full items-center justify-center border border-[#D6CEBF] bg-[#F6F2E9] px-3 text-center">
                    <p className="font-display text-[11px] font-semibold leading-snug tracking-[0.14em] text-[#1A2A4A] uppercase">
                      {initials(client.name)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
