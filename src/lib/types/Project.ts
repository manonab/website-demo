import type { StaticImageData } from "next/image";
import type { IconKey } from "@/lib/icons";

export type ProcessStep = {
  icon: IconKey;
  title: string;
  description: string;
  details: string[];
};

export type Project = {
  title: string;
  category: string;
  year: string;
  client: string;
  duration: string;
  services: string[];
  image: StaticImageData;
  gallery: StaticImageData[];
  challenge: string;
  solution: string;
  process: ProcessStep[];
  results: string[];
  colors: `#${string}`[];
  typography: string[];
};
