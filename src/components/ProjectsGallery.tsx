"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { projects, projectCategories } from "@/lib/projects";
import { Reveal } from "@/components/Reveal";

export function ProjectsGallery() {
  const [active, setActive] = useState<(typeof projectCategories)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.category === active);
  }, [active]);

  const openLightbox = (projectId: string) => {
    const idx = filtered.findIndex((p) => p.id === projectId);
    if (idx >= 0) setLightboxIndex(idx);
  };

  const close = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);
  const next = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, close, prev, next]);

  // if filter changes and index is out of range, close
  useEffect(() => {
    if (lightboxIndex !== null && lightboxIndex >= filtered.length) {
      setLightboxIndex(null);
    }
  }, [filtered.length, lightboxIndex]);

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div>
      {/* Filters */}
      <Reveal>
        <div className="flex flex-wrap gap-2.5">
          {projectCategories.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 text-[13px] font-medium tracking-wide border transition-all duration-200 ${
                  isActive
                    ? "bg-gold text-[#0b1220] border-gold"
                    : "bg-transparent text-cream/70 border-white/15 hover:border-gold/40 hover:text-cream"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Grid */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project, i) => (
          <Reveal key={project.id} delay={Math.min(i * 0.04, 0.25)} className="h-full">
            <button
              type="button"
              onClick={() => openLightbox(project.id)}
              className="group relative flex h-full w-full flex-col overflow-hidden border border-white/10 bg-[#111a2e]/50 text-left transition-all duration-300 hover:border-gold/30 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover img-zoom"
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111a2e] via-[#111a2e]/10 to-transparent opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0b1220]/70 border border-white/20 text-cream backdrop-blur-sm">
                    <ZoomIn className="h-5 w-5" />
                  </span>
                </div>
                <span className="absolute top-4 left-4 bg-[#0b1220]/70 backdrop-blur-sm border border-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-gold">
                  {project.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl text-cream group-hover:text-gold transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-cream/60 line-clamp-2">
                  {project.description}
                </p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox */}
      {current && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#070b14]/92 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="relative w-full max-w-6xl">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-gold">
                  {current.category}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl text-cream truncate">
                  {current.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 flex-none">
                <span className="hidden sm:inline text-sm text-cream/45 mr-2">
                  {lightboxIndex + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous project"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-cream/80 hover:border-gold/50 hover:text-gold transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next project"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-cream/80 hover:border-gold/50 hover:text-gold transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-cream/80 hover:border-gold/50 hover:text-gold transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="grid lg:grid-cols-5 border border-white/10 bg-[#0b1220] overflow-hidden">
              <div className="relative lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:min-h-[560px] bg-[#070b14]">
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
              </div>
              <div className="lg:col-span-2 p-7 sm:p-8 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10">
                <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gold">Project Details</p>
                <h4 className="mt-4 font-display text-3xl text-cream leading-snug">{current.title}</h4>
                <p className="mt-5 text-[15px] leading-8 text-cream/65">{current.description}</p>
                <div className="mt-8 border-t border-white/10 pt-6 space-y-3 text-sm">
                  <div className="flex gap-4">
                    <span className="text-cream/40 w-20 flex-none">Category</span>
                    <span className="text-cream/80">{current.category}</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-cream/40 w-20 flex-none">Company</span>
                    <span className="text-cream/80">Noman Brothers</span>
                  </div>
                </div>
                <p className="mt-8 text-xs leading-6 text-cream/35">
                  This is a sample portfolio entry. Replace with genuine Noman Brothers project photos and details.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
