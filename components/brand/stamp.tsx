import { Heart } from "lucide-react";

import { Monkey } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

const SIZE = 200;
const CENTER = SIZE / 2;

function wavyCircle(radius: number, amplitude: number, waves: number, steps = 192) {
  const points = Array.from({ length: steps }, (_, index) => {
    const angle = (index / steps) * Math.PI * 2;
    const r = radius + amplitude * Math.sin(waves * angle);
    return `${(CENTER + r * Math.cos(angle)).toFixed(2)} ${(CENTER + r * Math.sin(angle)).toFixed(2)}`;
  });
  return `M${points.join("L")}Z`;
}

const EDGE = wavyCircle(94, 3.2, 24);
const TEXT_RADIUS = 66;
const CIRCUMFERENCE = Math.floor(2 * Math.PI * TEXT_RADIUS) - 2;

export function Stamp({
  id,
  text = "Eat good · Feel better · ",
  center = "heart",
  spin = true,
  className,
}: {
  id: string;
  text?: string;
  center?: "heart" | "monkey";
  spin?: boolean;
  className?: string;
}) {
  const pathId = `stamp-${id}`;
  const fontSize = Math.min(16, 360 / (text.length * 0.78));
  return (
    <div className={cn("relative aspect-square w-36 text-primary", className)} aria-hidden="true">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full">
        <path d={EDGE} className="fill-current opacity-[0.08]" />
        <path d={EDGE} fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className={cn("absolute inset-0 size-full", spin && "animate-spin-slow")}>
        <defs>
          <path
            id={pathId}
            d={`M ${CENTER} ${CENTER} m -${TEXT_RADIUS} 0 a ${TEXT_RADIUS} ${TEXT_RADIUS} 0 1 1 ${TEXT_RADIUS * 2} 0 a ${TEXT_RADIUS} ${TEXT_RADIUS} 0 1 1 -${TEXT_RADIUS * 2} 0`}
          />
        </defs>
        <text className="fill-current font-sans font-medium uppercase" style={{ fontSize }}>
          <textPath href={`#${pathId}`} textLength={CIRCUMFERENCE} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        {center === "monkey" ? (
          <Monkey className="w-[42%]" />
        ) : (
          <Heart className="size-[26%]" strokeWidth={1.4} />
        )}
      </div>
    </div>
  );
}
