import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ServiceCard({
  title,
  description,
  image,
  division,
}: {
  title: string;
  description: string;
  image: string;
  division?: string;
}) {
  return (
    <div className="group flex h-full flex-col overflow-hidden border border-white/10 bg-[#111a2e]/50 transition-all duration-300 hover:border-gold/30 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          loading="lazy"
          quality={72}
          className="object-cover img-zoom"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111a2e]/70 via-transparent to-transparent" />
        {division && (
          <span className="absolute top-4 left-4 bg-[#0b1220]/70 backdrop-blur-sm border border-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-gold">
            {division}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl text-cream group-hover:text-gold transition-colors">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-cream/60 flex-1">{description}</p>
        <Link
          href={`/contact?service=${encodeURIComponent(title)}`}
          className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-gold/90 hover:text-gold transition-colors"
        >
          Enquire now <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
