import { clients } from "@/lib/clients";
import { ClientLogo } from "./ClientLogo";

function ClientMarqueeRow({ reverse = false }: { reverse?: boolean }) {
  // Duplicate the client list so the track can loop seamlessly.
  const items = [...clients, ...clients];
  return (
    <div className={`marquee-track ${reverse ? "marquee-track--reverse" : "marquee-track--forward"}`}>
      {items.map((client, index) => (
        <ClientLogo
          key={`${client.name}-${index}`}
          name={client.name}
          logo={client.logo}
          logoClassName={client.logoClassName}
          className="h-24 w-48 shrink-0 rounded-sm border border-[#E8E1D5] bg-[#FAF8F3] sm:h-28 sm:w-56"
        />
      ))}
    </div>
  );
}

export function ClientLogoMarquee() {
  return (
    <div className="clients-marquee overflow-hidden bg-[#FAF8F3] space-y-3">
      <ClientMarqueeRow />
      <ClientMarqueeRow reverse />
    </div>
  );
}

