import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

function maskStyle(src: string): CSSProperties {
  return { maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` };
}

export function Wordmark({ className, label = "Limona" }: { className?: string; label?: string }) {
  return (
    <span
      role="img"
      aria-label={label}
      style={maskStyle("/brand/limona-wordmark.png")}
      className={cn("brand-mask inline-block aspect-[430/76] h-6", className)}
    />
  );
}

export function Lockup({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Limona · Eat good, feel better"
      style={maskStyle("/brand/limona-lockup.png")}
      className={cn("brand-mask inline-block aspect-[440/125] h-12", className)}
    />
  );
}

export function Monkey({ className, decorative = true }: { className?: string; decorative?: boolean }) {
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : "El mono de Limona"}
      style={maskStyle("/brand/mono.png")}
      className={cn("brand-mask inline-block aspect-[510/475] w-24", className)}
    />
  );
}
