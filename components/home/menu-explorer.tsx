"use client";

import { useMemo } from "react";
import { Search, X } from "lucide-react";

import { TagIcon } from "@/components/brand/icons";
import { Monkey } from "@/components/brand/logo";
import {
  resetExplorer,
  setQuery,
  setSection,
  toggleTag,
  useExplorer,
  type ExplorerSection,
} from "@/components/home/explorer-store";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import { PRODUCTS, SECTIONS, TAG_IDS, TAGS } from "@/lib/menu";
import { bestConfigFor, matchesQuery } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

export function MenuExplorer() {
  const { section, tags, query } = useExplorer();

  const results = useMemo(
    () =>
      PRODUCTS.flatMap((product) => {
        if (!matchesQuery(product, query)) return [];
        const config = bestConfigFor(product, tags);
        return config ? [{ product, config }] : [];
      }),
    [tags, query],
  );

  const tabs: { id: ExplorerSection; label: string; count: number }[] = [
    { id: "todo", label: "Todo", count: results.length },
    ...SECTIONS.map((item) => ({
      id: item.id,
      label: item.label,
      count: results.filter((result) => result.product.section === item.id).length,
    })),
  ];

  const visible = section === "todo" ? results : results.filter((result) => result.product.section === section);
  const groups = SECTIONS.map((item) => ({
    section: item,
    items: visible.filter((result) => result.product.section === item.id),
  })).filter((group) => group.items.length > 0);

  const filtered = tags.length > 0 || query.trim().length > 0;

  return (
    <section id="carta" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          label="La carta y el Market"
          title="Elige con"
          accent="todo a la vista."
          lead="Platos y productos reales de Limona, organizados por momento del día y por estilo de alimentación. Abre cualquier ficha para ver ingredientes, alérgenos e información nutricional."
        />

        <div className="mt-10 rounded-3xl border border-border bg-cream p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Buscar en la carta</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Busca un plato o ingrediente: açaí, salmón, almendras…"
                className="h-12 w-full rounded-full border border-input bg-background pr-4 pl-11 text-sm outline-none placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/25"
              />
            </label>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="text-sm text-muted-foreground" aria-live="polite">
                <span className="font-medium text-primary tabular-nums">{visible.length}</span>{" "}
                {visible.length === 1 ? "resultado" : "resultados"}
              </p>
              {filtered ? (
                <button
                  type="button"
                  onClick={resetExplorer}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-secondary"
                >
                  <X className="size-3.5" />
                  Limpiar filtros
                </button>
              ) : null}
            </div>
          </div>
          <div className="mt-4">
            <p className="eyebrow text-muted-foreground">Filtra por estilo</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {TAG_IDS.map((tag) => {
                const active = tags.includes(tag);
                return (
                  <li key={tag}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleTag(tag)}
                      title={TAGS[tag].description}
                      className={cn(
                        "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[0.82rem] font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-primary/15 bg-background text-foreground/80 hover:border-primary/40 hover:text-primary",
                      )}
                    >
                      <TagIcon tag={tag} className="size-3.5" strokeWidth={1.9} />
                      {TAGS[tag].label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="sticky top-16 z-20 -mx-4 mt-6 border-b border-border/70 bg-background px-4 sm:top-[4.5rem] sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div role="tablist" aria-label="Momentos del día" className="scrollbar-none flex gap-1.5 overflow-x-auto py-3">
            {tabs.map((tab) => {
              const active = section === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSection(tab.id)}
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
                    active ? "bg-peach text-primary" : "text-foreground/65 hover:bg-secondary hover:text-primary",
                    tab.count === 0 && !active && "opacity-50",
                  )}
                >
                  {tab.label}
                  <span
                    className={cn(
                      "rounded-full px-1.5 text-[0.7rem] tabular-nums",
                      active ? "bg-background/70" : "bg-muted",
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {groups.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-primary/20 px-6 py-16 text-center">
            <Monkey className="w-24 text-primary/70" />
            <p className="display mt-6 text-2xl text-primary">Nada por aquí, todavía</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Ningún producto cumple todos esos filtros a la vez. Quita alguno o busca otro ingrediente.
            </p>
            <button
              type="button"
              onClick={resetExplorer}
              className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
            >
              Ver toda la carta
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-14">
            {groups.map((group) => (
              <div key={group.section.id}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                  <h3 className="display text-2xl text-primary sm:text-[1.75rem]">{group.section.label}</h3>
                  <p className="max-w-xl text-sm text-muted-foreground sm:text-right">{group.section.blurb}</p>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {group.items.map(({ product, config }) => (
                    <ProductCard key={product.slug} product={product} config={config} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
