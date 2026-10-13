"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Clock, Link2, Minus, Plus, ShieldAlert, Snowflake, Store } from "lucide-react";
import { toast } from "sonner";

import { useCart } from "@/components/cart/cart-provider";
import { NutritionFacts } from "@/components/product/nutrition-facts";
import { OptionGroups } from "@/components/product/option-groups";
import { AllergenPills, TagList } from "@/components/product/tags";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/menu";
import {
  allergensFor,
  configFromSearch,
  displayTagsFor,
  hrefFor,
  imageFor,
  ingredientsFor,
  nutrientsFor,
  priceFor,
  toggleOption,
  tracesFor,
  type ProductConfig,
} from "@/lib/nutrition";
import { SITE } from "@/lib/site";

const MAX_QUANTITY = 20;

function Quantity({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="flex h-12 items-center rounded-full border border-primary/20 bg-background">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label="Quitar una unidad"
        className="grid size-12 place-items-center rounded-full text-primary transition-colors hover:bg-secondary disabled:opacity-35"
      >
        <Minus className="size-4" />
      </button>
      <span className="w-6 text-center text-sm font-medium tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(MAX_QUANTITY, value + 1))}
        disabled={value >= MAX_QUANTITY}
        aria-label="Agregar una unidad"
        className="grid size-12 place-items-center rounded-full text-primary transition-colors hover:bg-secondary disabled:opacity-35"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}

function DetailBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border pt-6">
      <h2 className="eyebrow text-ember">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function ProductDetail({
  product,
  config,
  onConfigChange,
}: {
  product: Product;
  config: ProductConfig;
  onConfigChange?: (config: ProductConfig) => void;
}) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const nutrients = nutrientsFor(product, config);
  const price = priceFor(product, config);
  const allergens = allergensFor(product, config);
  const traces = tracesFor(product, config);
  const StorageIcon = product.market?.storage === "Congelado" ? Snowflake : Store;

  async function copyLink() {
    const url = new URL(hrefFor(product, config), window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(url);
      toast("Enlace copiado", { description: "Comparte esta versión exacta del plato." });
    } catch {
      toast("No pudimos copiar el enlace", { description: url });
    }
  }

  return (
    <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2 lg:grid-rows-[auto_auto_1fr]">
      <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-peach-soft lg:col-start-1 lg:row-start-1">
        <Image
          src={imageFor(product, config)}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 40rem, 100vw"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {product.badge ? (
            <span className="rounded-full bg-background/95 px-3 py-1 text-xs font-medium text-primary">
              {product.badge}
            </span>
          ) : null}
          {product.market ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground">
              <StorageIcon className="size-3.5" />
              {product.market.storage}
            </span>
          ) : null}
        </div>
      </div>

      <div className="min-w-0 space-y-8 lg:col-start-2 lg:row-span-3 lg:row-start-1">
        <div>
          <p className="eyebrow text-ember">
            {product.market ? `Limona Market · ${product.market.format}` : product.menuCategory}
          </p>
          <h1 className="display mt-3 text-[2.4rem] text-primary sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground">{product.description}</p>
          <TagList tags={displayTagsFor(product, config)} size="md" className="mt-5" />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
            <p>
              <span className="block text-3xl font-medium text-primary tabular-nums" aria-live="polite">
                {formatPrice(price)}
              </span>
              <span className="text-sm text-muted-foreground">{product.serving}</span>
            </p>
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-secondary"
            >
              <Link2 className="size-3.5" />
              Copiar enlace de esta versión
            </button>
          </div>
          {product.availability ? (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-peach-soft px-3 py-1.5 text-xs font-medium text-primary">
              <Clock className="size-3.5" />
              {product.availability}
            </p>
          ) : null}
        </div>

        <OptionGroups
          product={product}
          config={config}
          onToggle={(groupId, optionId) => onConfigChange?.(toggleOption(product, config, groupId, optionId))}
        />

        <div className="flex flex-col gap-3 min-[420px]:flex-row">
          <Quantity value={quantity} onChange={setQuantity} />
          <Button
            type="button"
            size="lg"
            onClick={() => addItem(product.slug, config, quantity)}
            className="h-12 flex-1 rounded-full text-[0.95rem]"
          >
            <Plus />
            Añadir {formatPrice(price * quantity)}
          </Button>
        </div>

        <DetailBlock title="Ingredientes">
          <ul className="flex flex-wrap gap-2">
            {ingredientsFor(product, config).map((ingredient) => (
              <li key={ingredient} className="rounded-full bg-cream px-3 py-1.5 text-sm text-foreground/85">
                {ingredient}
              </li>
            ))}
          </ul>
        </DetailBlock>

        <DetailBlock title="Alérgenos">
          {allergens.length > 0 ? (
            <>
              <p className="text-sm text-muted-foreground">Contiene</p>
              <AllergenPills allergens={allergens} className="mt-2" />
            </>
          ) : (
            <p className="text-sm text-foreground/85">No contiene ninguno de los alérgenos principales.</p>
          )}
          {traces.length > 0 ? (
            <>
              <p className="mt-4 text-sm text-muted-foreground">Puede contener trazas de</p>
              <AllergenPills allergens={traces} tone="traces" className="mt-2" />
            </>
          ) : null}
          <p className="mt-5 flex gap-2.5 rounded-2xl bg-peach-soft p-4 text-[0.82rem] leading-relaxed text-primary">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-ember" strokeWidth={1.8} />
            Nuestros platos pueden contener canela, nueces y otros frutos secos. Cuéntanos si tienes alguna restricción.
          </p>
        </DetailBlock>
      </div>

      <NutritionFacts
        nutrients={nutrients}
        serving={product.serving}
        className="lg:col-start-1 lg:row-start-2"
      />

      <aside className="self-start rounded-3xl bg-sage-soft p-6 text-olive lg:col-start-1 lg:row-start-3">
        <p className="eyebrow text-olive/75">Nota de nutrición</p>
        <p className="accent mt-3 text-xl leading-snug">{product.note}</p>
        <p className="mt-4 text-xs text-olive/75">
          {SITE.author.name} · {SITE.author.role}
        </p>
      </aside>
    </div>
  );
}

export function ProductDetailFromUrl({ product }: { product: Product }) {
  const searchParams = useSearchParams();
  const config = configFromSearch(product, searchParams.toString());
  return (
    <ProductDetail
      product={product}
      config={config}
      onConfigChange={(next) => window.history.replaceState(null, "", hrefFor(product, next))}
    />
  );
}
