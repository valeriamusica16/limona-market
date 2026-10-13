"use client";

import { Check } from "lucide-react";

import { formatGrams, formatPrice } from "@/lib/format";
import type { OptionGroup, Product, ProductOption } from "@/lib/menu";
import { canToggle, groupsOf, kcalOf, type ProductConfig } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

function groupHint(group: OptionGroup) {
  if (group.kind === "single") return "Elige 1";
  if (group.min && group.max) return `Elige de ${group.min} a ${group.max}`;
  if (group.max) return `Opcional · hasta ${group.max}`;
  return "Opcional";
}

function priceLabel(group: OptionGroup, option: ProductOption) {
  if (group.pricing === "absolute") return formatPrice(option.price);
  if (option.price > 0) return `+${formatPrice(option.price)}`;
  return group.kind === "single" ? "Incluido" : "Sin costo";
}

function nutritionHint(option: ProductOption) {
  if (!option.nutrients) return null;
  const kcal = kcalOf({ protein: 0, carbs: 0, sugars: 0, fat: 0, fiber: 0, ...option.nutrients });
  const protein = option.nutrients.protein ?? 0;
  const parts = [`+${kcal} kcal`];
  if (protein >= 1) parts.push(`${formatGrams(protein)} g proteína`);
  return parts.join(" · ");
}

export function OptionGroups({
  product,
  config,
  onToggle,
  columns = 2,
  className,
}: {
  product: Product;
  config: ProductConfig;
  onToggle: (groupId: string, optionId: string) => void;
  columns?: 1 | 2 | 3;
  className?: string;
}) {
  const groups = groupsOf(product);
  if (groups.length === 0) return null;

  return (
    <div className={cn("space-y-6", className)}>
      {groups.map((group, index) => {
        const selected = config[group.id] ?? [];
        return (
          <fieldset key={group.id}>
            <legend className="flex w-full items-baseline justify-between gap-3">
              <span className="text-sm font-medium text-primary">
                {groups.length > 1 ? <span className="mr-2 text-ember tabular-nums">{index + 1}.</span> : null}
                {group.title}
              </span>
              <span className="text-xs text-muted-foreground">{groupHint(group)}</span>
            </legend>
            <div
              className={cn(
                "mt-3 grid grid-cols-1 gap-2",
                columns >= 2 && "sm:grid-cols-2",
                columns === 3 && "xl:grid-cols-3",
              )}
            >
              {group.options.map((option) => {
                const checked = selected.includes(option.id);
                const disabled = !checked && !canToggle(group, config, option.id);
                const hint = [option.detail, nutritionHint(option)].filter(Boolean).join(" · ");
                return (
                  <label
                    key={option.id}
                    className={cn(
                      "group/option relative flex cursor-pointer items-center gap-3 rounded-2xl border border-primary/12 bg-card px-3.5 py-3 transition-colors hover:border-primary/35",
                      "has-checked:border-primary has-checked:bg-peach-soft has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                      "has-disabled:cursor-not-allowed has-disabled:opacity-45 has-disabled:hover:border-primary/12",
                    )}
                  >
                    <input
                      type={group.kind === "single" ? "radio" : "checkbox"}
                      name={`${product.slug}-${group.id}`}
                      value={option.id}
                      checked={checked}
                      disabled={disabled}
                      onChange={() => onToggle(group.id, option.id)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-5 shrink-0 place-items-center border border-primary/30 text-primary-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary",
                        group.kind === "single" ? "rounded-full" : "rounded-md",
                      )}
                    >
                      <Check className="size-3 opacity-0 transition-opacity group-has-checked/option:opacity-100" strokeWidth={3} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm leading-snug font-medium text-foreground">{option.label}</span>
                      {hint ? <span className="mt-0.5 block text-xs text-muted-foreground">{hint}</span> : null}
                    </span>
                    <span className="shrink-0 text-xs font-medium text-primary tabular-nums">
                      {priceLabel(group, option)}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
