// src/components/ui/ProcessTimeline.tsx
import { Lightbulb, Palette, Sparkles, type LucideIcon } from "lucide-react";

type Step = {
  icon: unknown; // tolérant aux anciennes données
  title: string;
  description: string;
  details: string[];
};

const ICONS_BY_NAME: Record<string, LucideIcon> = {
  Lightbulb,
  Palette,
  Sparkles,
};

function resolveIcon(icon: unknown): LucideIcon {
  // cas 1: déjà une string ("Lightbulb")
  if (typeof icon === "string") {
    const key = icon.trim();
    return ICONS_BY_NAME[key] ?? Lightbulb;
  }
  // cas 2: on t’a passé directement le composant (ancienne data)
  if (typeof icon === "function") {
    return icon as LucideIcon;
  }
  // fallback
  return Lightbulb;
}

export default function ProcessTimeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative border-s border-border/60 ps-6 space-y-8">
      {steps.map((s, i) => {
        const Icon = resolveIcon(s.icon);
        return (
          <li key={i} className="group">
            <span className="absolute -start-3 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-accent/15">
              <Icon size={16} className="text-accent" />
            </span>
            <h3 className="text-base font-semibold">{s.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {s.description}
            </p>
            <ul className="mt-3 space-y-1">
              {s.details.map((d, idx) => (
                <li
                  key={idx}
                  className="flex gap-2 text-sm text-muted-foreground"
                >
                  {/* tu peux garder CheckCircle2 ici */}
                  <span className="mt-1 block h-1.5 w-1.5 rounded-full bg-accent/60" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
