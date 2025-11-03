import { Lightbulb, Palette, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const ICONS = {
  Lightbulb,
  Palette,
  Sparkles,
} as const;

export type IconKey = keyof typeof ICONS; // "Lightbulb" | "Palette" | "Sparkles"
export type IconComponent = (typeof ICONS)[IconKey] & LucideIcon;
