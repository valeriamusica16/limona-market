import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const TONES = {
  default: { eyebrow: "text-ember", title: "text-primary", accent: "text-ember", lead: "text-muted-foreground" },
  olive: { eyebrow: "text-olive/75", title: "text-olive", accent: "text-olive/80", lead: "text-olive/80" },
  light: {
    eyebrow: "text-apricot",
    title: "text-primary-foreground",
    accent: "text-apricot",
    lead: "text-primary-foreground/75",
  },
} as const;

export function SectionHeading({
  number,
  label,
  title,
  accent,
  lead,
  align = "left",
  tone = "default",
  className,
}: {
  number: string;
  label: string;
  title: ReactNode;
  accent?: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: keyof typeof TONES;
  className?: string;
}) {
  const colors = TONES[tone];
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow flex items-center gap-3", colors.eyebrow, align === "center" && "justify-center")}>
        <span className="tabular-nums">{number}</span>
        <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
        {label}
      </p>
      <h2 className={cn("display mt-5 text-[2.35rem] text-balance sm:text-5xl lg:text-[3.6rem]", colors.title)}>
        {title}
        {accent ? (
          <>
            {" "}
            <span className={cn("accent", colors.accent)}>{accent}</span>
          </>
        ) : null}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-pretty sm:text-[1.05rem]",
            colors.lead,
            align === "center" && "mx-auto max-w-2xl",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
