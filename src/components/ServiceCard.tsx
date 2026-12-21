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
    <div className="group surface-shadow flex h-full flex-col overflow-hidden border border-[#E8E1D5] bg-[#F1EBDD] transition-all duration-300 hover:border-[#1A2A4A] hover:-translate-y-1">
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#F1EBDD]/70 via-transparent to-transparent" />
        {division && (
          <span className="absolute top-4 left-4 bg-[#FAF8F3]/70 backdrop-blur-sm border border-[#E8E1D5] px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#1A2A4A]">
            {division}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl text-[#28251F] group-hover:text-[#1A2A4A] transition-colors">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-[#59554D] flex-1">{description}</p>
        <Link
          href={`/contact?service=${encodeURIComponent(title)}`}
          className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#1A2A4A] hover:text-[#1A2A4A] transition-colors"
        >
          Enquire now <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
