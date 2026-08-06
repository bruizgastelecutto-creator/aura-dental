"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

export default function BeforeAfterSlider({
  before,
  after,
  title,
}: {
  before: string;
  after: string;
  title: string;
}) {
  const [value, setValue] = useState(50);

  return (
    <div className="group relative aspect-[4/5] w-full select-none overflow-hidden rounded-2xl shadow-card">
      <Image
        src={after}
        alt={`${title} - después`}
        fill
        sizes="(max-width: 1024px) 90vw, 30vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
      >
        <Image
          src={before}
          alt={`${title} - antes`}
          fill
          sizes="(max-width: 1024px) 90vw, 30vw"
          className="object-cover"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 flex w-0.5 -translate-x-1/2 items-center bg-white"
        style={{ left: `${value}%` }}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-petrol-800 shadow-soft">
          <MoveHorizontal size={16} />
        </span>
      </div>

      <span className="absolute left-3 top-3 rounded-full bg-petrol-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
        Antes
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-turquoise-500/90 px-3 py-1 text-xs font-semibold text-petrol-950 backdrop-blur-sm">
        Después
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-label={`Comparar antes y después: ${title}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
