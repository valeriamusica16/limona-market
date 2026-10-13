import { formatGrams, formatKcal, formatPercent } from "@/lib/format";
import type { Nutrients } from "@/lib/menu";
import { energyShares, kcalOf, netCarbsOf } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const MACROS = [
  { key: "protein", label: "Proteína", color: "bg-macro-protein" },
  { key: "carbs", label: "Carbohidratos", color: "bg-macro-carbs" },
  { key: "fat", label: "Grasa", color: "bg-macro-fat" },
] as const;

export function EnergyBar({ nutrients, className }: { nutrients: Nutrients; className?: string }) {
  const shares = energyShares(nutrients);
  return (
    <div className={className}>
      <div className="flex h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        {MACROS.map((macro) => (
          <span
            key={macro.key}
            className={cn("h-full transition-[width] duration-500", macro.color)}
            style={{ width: `${shares[macro.key]}%` }}
          />
        ))}
      </div>
      <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {MACROS.map((macro) => (
          <li key={macro.key} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={cn("size-2 rounded-full", macro.color)} />
            {macro.label} <span className="font-medium text-foreground tabular-nums">{formatPercent(shares[macro.key])}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NutritionFacts({
  nutrients,
  serving,
  className,
}: {
  nutrients: Nutrients;
  serving: string;
  className?: string;
}) {
  const rows = [
    { label: "Proteína", value: nutrients.protein },
    { label: "Carbohidratos", value: nutrients.carbs },
    { label: "Azúcares", value: nutrients.sugars, nested: true },
    { label: "Fibra", value: nutrients.fiber, nested: true },
    { label: "Grasa", value: nutrients.fat },
  ];

  return (
    <div className={cn("rounded-3xl border border-border bg-card p-5 sm:p-6", className)}>
      <div className="flex items-end justify-between gap-4 border-b-4 border-primary pb-3">
        <div>
          <p className="eyebrow text-ember">Información nutricional</p>
          <p className="mt-1 text-sm text-muted-foreground">{serving}</p>
        </div>
        <p className="text-right">
          <span className="block text-3xl leading-none font-medium text-primary tabular-nums" aria-live="polite">
            {formatKcal(kcalOf(nutrients))}
          </span>
          <span className="text-xs text-muted-foreground">kcal</span>
        </p>
      </div>
      <table className="mt-1 w-full text-sm">
        <caption className="sr-only">Información nutricional por porción</caption>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-border last:border-b-0">
              <th
                scope="row"
                className={cn(
                  "py-2.5 text-left font-normal",
                  row.nested ? "pl-4 text-muted-foreground" : "font-medium text-foreground",
                )}
              >
                {row.label}
              </th>
              <td className="py-2.5 text-right tabular-nums">{formatGrams(row.value)} g</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-1 text-xs text-muted-foreground">
        Carbohidratos netos: <span className="tabular-nums">{formatGrams(netCarbsOf(nutrients))} g</span>
      </p>
      <EnergyBar nutrients={nutrients} className="mt-5" />
      <p className="mt-5 text-[0.72rem] leading-relaxed text-muted-foreground">
        Valores estimados para esta muestra. En la web final se calculan con las recetas y gramajes reales de Limona.
      </p>
    </div>
  );
}
