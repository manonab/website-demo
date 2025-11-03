"use client";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

export default function BeforeAfter({
  before,
  after,
  alt,
}: {
  before: StaticImageData;
  after: StaticImageData;
  alt: string;
}) {
  const [x, setX] = useState(50);
  return (
    <div className="relative w-full h-[420px] rounded-2xl overflow-hidden">
      <Image
        src={before}
        alt={alt}
        fill
        className="object-cover"
        placeholder="blur"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}
      >
        <Image
          src={after}
          alt={alt}
          fill
          className="object-cover"
          placeholder="blur"
        />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={x}
        onChange={(e) => setX(parseInt(e.target.value))}
        className="absolute inset-x-4 bottom-4 accent-[hsl(var(--accent))] w-[calc(100%-2rem)]"
        aria-label="Comparateur avant/après"
      />
    </div>
  );
}
