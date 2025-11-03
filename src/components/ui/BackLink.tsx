// components/ui/BackLink.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

type BackLinkProps = {
  href?: string; // default: /portfolio
  label?: string; // default: "Retour aux réalisations"
  floatingOnScroll?: boolean; // shrink + shadow after scroll
  className?: string;
};

export default function BackLink({
  href = "/portfolio",
  label = "Retour aux réalisations",
  floatingOnScroll = true,
  className = "",
}: BackLinkProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!floatingOnScroll) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [floatingOnScroll]);

  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className={[
        // base pill
        "inline-flex items-center gap-2 rounded-full",
        "px-3.5 py-2 text-sm font-medium",
        // glass/ghost style
        "bg-background/60 text-foreground/80",
        "backdrop-blur-sm border border-white/10",
        // interactions
        "hover:text-accent hover:border-accent/30 hover:bg-accent/10",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
        "transition-all duration-200",
        // floating compaction after scroll
        floatingOnScroll && scrolled ? "shadow-sm px-3 py-1.5 text-xs" : "",
        className,
      ].join(" ")}
    >
      <ArrowLeft size={16} className="shrink-0" />
      <span className="hidden xs:inline">{label}</span>
      <span className="xs:hidden">Retour</span>
    </Link>
  );
}
