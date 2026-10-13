import { AllergenIcon, TagIcon } from "@/components/brand/icons";
import { ALLERGEN_LABELS, TAGS, type Allergen, type TagId } from "@/lib/menu";
import { cn } from "@/lib/utils";

const TAG_STYLES: Record<TagId, string> = {
  "sin-azucar-anadida": "bg-peach-soft text-ember",
  "sin-gluten": "bg-[#fbefd9] text-[#7d5212]",
  keto: "bg-[#f6e0d6] text-primary",
  vegetariano: "bg-sage-soft text-olive",
  vegano: "bg-mint/60 text-olive",
  "sin-lacteos": "bg-[#e5edf2] text-[#2e4a5f]",
  "alto-en-proteina": "bg-[#f2dfdc] text-primary",
};

export function TagChip({ tag, size = "sm", className }: { tag: TagId; size?: "sm" | "md"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium whitespace-nowrap",
        size === "sm" ? "px-2 py-0.5 text-[0.68rem]" : "px-3 py-1 text-xs",
        TAG_STYLES[tag],
        className,
      )}
    >
      <TagIcon tag={tag} className={size === "sm" ? "size-3" : "size-3.5"} strokeWidth={1.9} />
      {TAGS[tag].label}
    </span>
  );
}

export function TagList({
  tags,
  size = "sm",
  className,
}: {
  tags: readonly TagId[];
  size?: "sm" | "md";
  className?: string;
}) {
  if (tags.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Etiquetas">
      {tags.map((tag) => (
        <li key={tag}>
          <TagChip tag={tag} size={size} />
        </li>
      ))}
    </ul>
  );
}

export function AllergenIcons({ allergens, className }: { allergens: readonly Allergen[]; className?: string }) {
  if (allergens.length === 0) return null;
  const label = `Contiene: ${allergens.map((allergen) => ALLERGEN_LABELS[allergen].toLowerCase()).join(", ")}`;
  return (
    <ul className={cn("flex flex-wrap items-center gap-1", className)} aria-label={label} title={label}>
      {allergens.map((allergen) => (
        <li
          key={allergen}
          className="grid size-6 place-items-center rounded-full border border-primary/12 text-primary/75"
        >
          <AllergenIcon allergen={allergen} className="size-3.5" strokeWidth={1.75} />
        </li>
      ))}
    </ul>
  );
}

export function AllergenPills({
  allergens,
  tone = "contains",
  className,
}: {
  allergens: readonly Allergen[];
  tone?: "contains" | "traces";
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {allergens.map((allergen) => (
        <li
          key={allergen}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
            tone === "contains"
              ? "bg-primary text-primary-foreground"
              : "border border-dashed border-primary/35 text-primary",
          )}
        >
          <AllergenIcon allergen={allergen} className="size-3.5" strokeWidth={1.75} />
          {ALLERGEN_LABELS[allergen]}
        </li>
      ))}
    </ul>
  );
}
