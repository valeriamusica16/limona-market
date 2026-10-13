import Image from "next/image";
import Link from "next/link";
import { Snowflake, Store } from "lucide-react";

import { QuickAddButton } from "@/components/product/add-to-cart-button";
import { AllergenIcons, TagList } from "@/components/product/tags";
import { formatGrams, formatPrice } from "@/lib/format";
import type { Product } from "@/lib/menu";
import {
  allergensFor,
  displayTagsFor,
  groupsOf,
  hrefFor,
  imageFor,
  kcalOf,
  nutrientsFor,
  priceFor,
  selectionFor,
  type ProductConfig,
} from "@/lib/nutrition";
import { cn } from "@/lib/utils";

function variantLabel(product: Product, config: ProductConfig) {
  const variant = selectionFor(product, config).find(({ group }) => group.pricing === "absolute");
  if (!variant || groupsOf(product).length === 0) return null;
  if (product.market) return variant.option.label;
  const label = variant.option.detail && /\d/.test(variant.option.detail)
    ? `${variant.option.label} · ${variant.option.detail}`
    : variant.option.label;
  return `Con ${label.toLowerCase()}`;
}

export function ProductCard({
  product,
  config,
  className,
}: {
  product: Product;
  config: ProductConfig;
  className?: string;
}) {
  const nutrients = nutrientsFor(product, config);
  const variant = variantLabel(product, config);
  const StorageIcon = product.market?.storage === "Congelado" ? Snowflake : Store;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-[0_24px_48px_-32px_rgb(116_56_48/0.45)]",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-peach-soft">
        <Image
          src={imageFor(product, config)}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 20rem, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2">
          {product.badge ? (
            <span className="rounded-full bg-background/95 px-2.5 py-1 text-[0.66rem] font-medium tracking-wider text-primary uppercase shadow-sm">
              {product.badge}
            </span>
          ) : (
            <span />
          )}
          {product.market ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/90 px-2.5 py-1 text-[0.66rem] font-medium text-primary-foreground">
              <StorageIcon className="size-3" />
              {product.market.storage}
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[0.68rem] font-medium tracking-[0.16em] text-muted-foreground uppercase">
          {product.market ? product.market.format : product.menuCategory}
        </p>
        <h3 className="mt-1.5 text-[1.05rem] leading-snug font-medium text-primary">
          <Link
            href={hrefFor(product, config)}
            className="outline-none after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:underline"
          >
            {product.name}
          </Link>
        </h3>
        {variant ? <p className="mt-0.5 text-xs font-medium text-ember">{variant}</p> : null}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        <TagList tags={displayTagsFor(product, config, 3)} className="mt-3" />
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="min-w-0">
            <p className="text-lg font-medium text-primary tabular-nums">{formatPrice(priceFor(product, config))}</p>
            <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
              {kcalOf(nutrients)} kcal · {formatGrams(nutrients.protein)} g proteína
              {product.market ? " por porción" : ""}
            </p>
            <AllergenIcons allergens={allergensFor(product, config)} className="mt-2" />
          </div>
          <QuickAddButton slug={product.slug} name={product.name} config={config} />
        </div>
      </div>
    </article>
  );
}
