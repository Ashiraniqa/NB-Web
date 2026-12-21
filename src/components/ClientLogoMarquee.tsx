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
          className="h-16 w-40 shrink-0 sm:w-44"
        />
      ))}
    </div>
  );
}

export function ClientLogoMarquee() {
  return (
    <div className="clients-marquee overflow-hidden bg-[#FAF8F3]">
      <ClientMarqueeRow />
      <ClientMarqueeRow reverse />
    </div>
  );
}
