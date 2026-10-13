"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lightbulb, Plus } from "lucide-react";

import { useCart } from "@/components/cart/cart-provider";
import { EnergyBar } from "@/components/product/nutrition-facts";
import { OptionGroups } from "@/components/product/option-groups";
import { AllergenPills, TagList } from "@/components/product/tags";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { formatGrams, formatKcal, formatPrice } from "@/lib/format";
import { BUILDER_SLUG, getProduct, type Nutrients, type Product, type TagId } from "@/lib/menu";
import {
  HIGH_PROTEIN_GRAMS,
  allergensFor,
  choicesFor,
  defaultConfig,
  displayTagsFor,
  hrefFor,
  imageFor,
  kcalOf,
  nutrientsFor,
  priceFor,
  tagsFor,
  toggleOption,
  type ProductConfig,
} from "@/lib/nutrition";

function tipsFor(config: ProductConfig, nutrients: Nutrients, tags: readonly TagId[]) {
  const tips: string[] = [];
  const base = config.base?.[0];
  const toppings = config.acompanamientos ?? [];
  if (nutrients.protein < HIGH_PROTEIN_GRAMS) {
    tips.push(
      base === "acai"
        ? "Con base de yogur griego sumas unos 15 g de proteína; con proteína ISO, 25 g más."
        : "Suma proteína ISO o colágeno para llegar a 20 g de proteína o más.",
    );
  }
  if (toppings.includes("granola-avena")) {
    tips.push("La granola de avena aporta fibra, pero también gluten y un poco de azúcar añadida.");
  }
  if (base === "yogur" && !tags.includes("keto")) {
    tips.push("¿Lo quieres keto? Quita la fruta y la granola de avena: los carbohidratos netos bajan de 15 g.");
  }
  if (tags.includes("keto")) {
    tips.push("Este bowl ya es keto: pocos carbohidratos netos y nada de azúcar añadida.");
  }
  return tips.slice(0, 2);
}

function Builder({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [config, setConfig] = useState<ProductConfig>(() => defaultConfig(product));
  const nutrients = nutrientsFor(product, config);
  const tags = tagsFor(product, config);
  const price = priceFor(product, config);
  const allergens = allergensFor(product, config);
  const tips = tipsFor(config, nutrients, tags);

  const metrics = [
    { label: "Proteína", value: `${formatGrams(nutrients.protein)} g` },
    { label: "Carbohidratos", value: `${formatGrams(nutrients.carbs)} g` },
    { label: "Azúcares", value: `${formatGrams(nutrients.sugars)} g` },
    { label: "Fibra", value: `${formatGrams(nutrients.fiber)} g` },
    { label: "Grasa", value: `${formatGrams(nutrients.fat)} g` },
  ];

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-8">
      <div>
        <div className="rounded-3xl border border-primary/10 bg-background p-5 sm:p-7">
          <OptionGroups
            product={product}
            config={config}
            onToggle={(groupId, optionId) => setConfig((current) => toggleOption(product, current, groupId, optionId))}
          />
        </div>
        <div className="sticky bottom-3 z-10 mt-4 lg:hidden">
          <div className="flex items-center gap-3 rounded-full bg-primary py-2 pr-2 pl-5 text-primary-foreground shadow-[0_20px_40px_-20px_rgb(116_56_48/0.8)]">
            <div className="min-w-0 flex-1 text-sm">
              <span className="font-medium tabular-nums">{formatPrice(price)}</span>
              <span className="text-primary-foreground/70 tabular-nums">
                {" "}
                · {formatKcal(kcalOf(nutrients))} kcal · {formatGrams(nutrients.protein)} g prot.
              </span>
            </div>
            <Button
              type="button"
              onClick={() => addItem(product.slug, config)}
              className="h-10 shrink-0 rounded-full bg-apricot px-4 text-primary hover:bg-apricot/90"
            >
              <Plus />
              Añadir
            </Button>
          </div>
        </div>
      </div>

      <aside className="overflow-hidden rounded-3xl border border-primary/10 bg-background lg:sticky lg:top-24">
        <div className="relative aspect-[16/10] bg-peach">
          <Image
            src={imageFor(product, config)}
            alt={config.base?.[0] === "yogur" ? "Bowl de yogur griego natural" : "Bowl de açaí"}
            fill
            sizes="(min-width: 1024px) 32rem, 100vw"
            className="object-cover"
          />
          <span className="absolute top-4 left-4 rounded-full bg-background/95 px-3 py-1 text-xs font-medium text-primary">
            Tu bowl
          </span>
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm leading-relaxed text-muted-foreground">{choicesFor(product, config).join(" · ")}</p>
            <p className="shrink-0 text-right">
              <span className="block text-2xl font-medium text-primary tabular-nums" aria-live="polite">
                {formatPrice(price)}
              </span>
            </p>
          </div>

          <div className="mt-5 flex items-end gap-3 border-b-4 border-primary pb-3">
            <span className="text-5xl leading-none font-medium text-primary tabular-nums" aria-live="polite">
              {formatKcal(kcalOf(nutrients))}
            </span>
            <span className="pb-1 text-sm text-muted-foreground">kcal estimadas</span>
          </div>
          <dl className="mt-1 grid grid-cols-2 gap-x-6 min-[420px]:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex items-baseline justify-between gap-2 border-b border-border py-2">
                <dt className="text-xs text-muted-foreground">{metric.label}</dt>
                <dd className="text-sm font-medium tabular-nums">{metric.value}</dd>
              </div>
            ))}
          </dl>
          <EnergyBar nutrients={nutrients} className="mt-4" />

          <div className="mt-5">
            <TagList tags={displayTagsFor(product, config)} size="md" />
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium text-muted-foreground">
              {allergens.length > 0 ? "Contiene" : "Sin alérgenos principales"}
            </p>
            {allergens.length > 0 ? <AllergenPills allergens={allergens} className="mt-2" /> : null}
          </div>

          {tips.length > 0 ? (
            <ul className="mt-5 space-y-2 rounded-2xl bg-peach-soft p-4">
              {tips.map((tip) => (
                <li key={tip} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-primary">
                  <Lightbulb className="mt-0.5 size-4 shrink-0 text-ember" strokeWidth={1.8} />
                  {tip}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Button
              type="button"
              size="lg"
              onClick={() => addItem(product.slug, config)}
              className="h-12 flex-1 rounded-full text-[0.95rem]"
            >
              <Plus />
              Añadir a mi pedido
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-primary/20 px-5 text-primary"
            >
              <Link href={hrefFor(product, config)}>
                Ver ficha
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}

export function BowlBuilder() {
  const product = getProduct(BUILDER_SLUG);
  return (
    <section id="arma-tu-bowl" className="bg-peach-soft py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="03"
          label="Arma tu bowl"
          title="Tú eliges,"
          accent="la ficha se arma sola."
          lead="Así se vería la información nutricional en la web: cada ingrediente que sumas actualiza al instante el precio, la energía, los macronutrientes, las etiquetas y los alérgenos. Con los precios reales de su bowl a tu estilo."
        />
        {product ? <Builder product={product} /> : null}
      </div>
    </section>
  );
}
