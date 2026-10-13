import Image from "next/image";
import { ArrowRight, CakeSlice, Package, ShoppingCart, Snowflake } from "lucide-react";

import { ExplorerLink } from "@/components/home/explorer-link";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import { productsIn, type MarketInfo } from "@/lib/menu";
import { defaultConfig } from "@/lib/nutrition";

const STORAGE: { id: MarketInfo["storage"]; icon: typeof Snowflake; text: string }[] = [
  { id: "Congelado", icon: Snowflake, text: "Bagels, waffles, tortillas y rollitos listos para tostar u hornear." },
  { id: "Despensa", icon: Package, text: "Granolas, mantequillas de maní y marañón y mermelada con stevia." },
  { id: "Repostería", icon: CakeSlice, text: "Brownies, galletas y bombones keto por caja, para compartir o regalar." },
];

const FEATURED = 8;

export function MarketSection() {
  const products = productsIn("market");

  return (
    <section id="market" className="bg-sage-soft py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              tone="olive"
              number="04"
              label="Limona Market"
              title="Limona"
              accent="en casa."
              lead="Productos para llevar a casa: congelados para tu semana, despensa y repostería keto por caja. Cada uno con la misma ficha clara que la carta, porción por porción."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {STORAGE.map((item) => (
                <li key={item.id} className="rounded-2xl bg-background/70 p-4">
                  <p className="flex items-center gap-2 text-sm font-medium text-olive">
                    <item.icon className="size-4" strokeWidth={1.7} />
                    {item.id}
                    <span className="ml-auto rounded-full bg-sage/30 px-2 text-xs tabular-nums">
                      {products.filter((product) => product.market?.storage === item.id).length}
                    </span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-olive/75">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-sage">
            <Image
              src="/images/fotos/bagels-keto.webp"
              alt="Bagels keto de harina de almendras rellenos, servidos con flores comestibles"
              fill
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="object-cover"
            />
            <div className="absolute right-4 bottom-4 left-4 flex items-start gap-3 rounded-2xl bg-background/92 p-4 backdrop-blur sm:right-auto sm:max-w-xs">
              <ShoppingCart className="mt-0.5 size-4 shrink-0 text-olive" strokeWidth={1.7} />
              <p className="text-xs leading-relaxed text-olive">
                En la web final, el Market puede ser una tienda WooCommerce con pago en línea, inventario y domicilios.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, FEATURED).map((product) => (
            <ProductCard key={product.slug} product={product} config={defaultConfig(product)} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ExplorerLink
            section="market"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-olive px-6 text-sm font-medium text-sage-soft transition-opacity hover:opacity-90"
          >
            Ver los {products.length} productos del Market
            <ArrowRight className="size-4" />
          </ExplorerLink>
        </div>
      </div>
    </section>
  );
}
