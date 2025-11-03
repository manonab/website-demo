// components/CaseTOC.tsx
"use client";
import { useEffect, useState } from "react";
const SECTIONS = [
  "apercu",
  "defi",
  "approche",
  "processus",
  "identite",
  "resultats",
  "galerie",
  "temoignage",
] as const;

export default function CaseTOC() {
  const [active, setActive] = useState<string>("apercu");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return (
    <nav className="space-y-1">
      {SECTIONS.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
            active === id
              ? "bg-accent/10 text-accent"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {label(id)}
        </a>
      ))}
    </nav>
  );
}
function label(id: string) {
  return {
    apercu: "Aperçu",
    defi: "Le défi",
    approche: "Approche",
    processus: "Processus",
    identite: "Identité visuelle",
    resultats: "Résultats",
    galerie: "Galerie",
  }[id]!;
}
