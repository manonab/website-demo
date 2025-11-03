"use client";

import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { Calendar, Tag } from "lucide-react";
import BackLink from "@/components/ui/BackLink";

type Props = {
  bg: StaticImageData;
  category: string;
  title: string;
  year: string;
  client: string;
};

export default function ParallaxHero({
  bg,
  category,
  title,
  year,
  client,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Respecte les préférences d’accessibilité
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY || 0;
        if (ref.current) {
          ref.current.style.setProperty("--p", String(y * 0.5)); // translate
          ref.current.style.setProperty("--s", String(1 + y * 0.0002)); // scale
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative h-[70vh] md:h-[80vh] overflow-hidden">
      <div
        ref={ref}
        className="absolute inset-0 will-change-transform"
        style={{
          transform: "translateY(var(--p,0px)) scale(var(--s,1))",
          transformOrigin: "center",
        }}
      >
        <Image
          src={bg}
          alt={title}
          fill
          sizes="100vw"
          priority
          placeholder="blur"
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />

      <div className="relative h-full container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-20">
        <BackLink className="w-fit mb-8" />
        <div className="max-w-4xl">
          <div className="inline-block px-4 py-1.5 bg-accent/15 backdrop-blur-sm text-accent rounded-full text-xs font-semibold mb-6 border border-accent/25">
            {category}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 font-outfit leading-tight">
            {title}
          </h1>
          <div className="flex flex-wrap gap-4 text-foreground/80 text-sm">
            <div className="flex items-center gap-2 bg-background/50 backdrop-blur-sm px-4 py-2 rounded-full">
              <Calendar size={16} className="text-accent" />
              <span>{year}</span>
            </div>
            <div className="flex items-center gap-2 bg-background/50 backdrop-blur-sm px-4 py-2 rounded-full">
              <Tag size={16} className="text-accent" />
              <span>{client}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
