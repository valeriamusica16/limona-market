import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { TagIcon } from "@/components/brand/icons";
import { Stamp } from "@/components/brand/stamp";
import { ExplorerLink } from "@/components/home/explorer-link";
import { AllergenIcons, TagList } from "@/components/product/tags";
import { Button } from "@/components/ui/button";
import { formatGrams } from "@/lib/format";
import { getProduct, TAGS, type TagId } from "@/lib/menu";
import { allergensFor, defaultConfig, displayTagsFor, hrefFor, kcalOf, nutrientsFor } from "@/lib/nutrition";

const QUICK_FILTERS: TagId[] = ["sin-azucar-anadida", "sin-gluten", "keto", "vegano", "alto-en-proteina"];

function FeaturedSheet() {
  const product = getProduct("bowl-jungle-acai");
  if (!product) return null;
  const config = defaultConfig(product);
  const nutrients = nutrientsFor(product, config);
  return (
    <Link
      href={hrefFor(product)}
      className="group absolute -bottom-8 left-1/2 w-[min(19rem,88%)] -translate-x-1/2 rounded-3xl bg-background/95 p-4 shadow-[0_30px_60px_-30px_rgb(116_56_48/0.55)] backdrop-blur transition-transform hover:-translate-y-1 sm:left-0 sm:translate-x-0 lg:-left-10"
    >
      <div className="flex items-center gap-3">
        <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl bg-peach-soft">
          <Image src={product.image} alt="" fill sizes="56px" className="object-cover" />
        </div>
        <div className="min-w-0">
          <p className="text-[0.66rem] font-medium tracking-[0.16em] text-muted-foreground uppercase">Ficha clara</p>
          <p className="truncate text-sm font-medium text-primary">{product.name}</p>
        </div>
        <ArrowRight className="ml-auto size-4 shrink-0 text-ember transition-transform group-hover:translate-x-0.5" />
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          { label: "kcal", value: String(kcalOf(nutrients)) },
          { label: "proteína", value: `${formatGrams(nutrients.protein)} g` },
          { label: "fibra", value: `${formatGrams(nutrients.fiber)} g` },
        ].map((item) => (
          <div key={item.label} className="rounded-xl bg-peach-soft px-2 py-2">
            <dt className="text-[0.66rem] text-muted-foreground">{item.label}</dt>
            <dd className="text-sm font-medium text-primary tabular-nums">{item.value}</dd>
          </div>
        ))}
      </dl>
      <TagList tags={displayTagsFor(product, config, 2)} className="mt-3" />
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3">
        <span className="text-[0.7rem] text-muted-foreground">Contiene</span>
        <AllergenIcons allergens={allergensFor(product, config)} />
      </div>
    </Link>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-peach">
      <Image
        src="/brand/fondo-hojas.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-top opacity-80"
        loading="eager"
      />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-4 pt-12 pb-24 sm:px-6 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-10 lg:px-8 lg:pt-16 lg:pb-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-background/75 px-3.5 py-1.5 text-xs font-medium text-primary">
            <MapPin className="size-3.5 text-ember" />
            Medellín · Distrito Avignon y Mall del Este
          </p>
          <h1 className="display mt-6 text-[2.9rem] text-primary min-[400px]:text-[3.3rem] sm:text-7xl lg:text-[5.2rem]">
            Balance todo el día,
            <span className="accent mt-1 block text-ember">con todo a la vista.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-primary/80">
            Brunch, almuerzo, postres y productos para llevar a casa. Cada plato con sus ingredientes, alérgenos e
            información nutricional, para elegir desde el disfrute y no desde la restricción.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-[0.95rem]">
              <Link href="/#carta">
                Explorar la carta
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-primary/25 bg-background/60 px-6 text-[0.95rem] text-primary hover:bg-background"
            >
              <Link href="/#arma-tu-bowl">Arma tu bowl</Link>
            </Button>
          </div>
          <div className="mt-9">
            <p className="text-xs font-medium text-primary/70">¿Qué buscas hoy?</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {QUICK_FILTERS.map((tag) => (
                <li key={tag}>
                  <ExplorerLink
                    tags={[tag]}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-primary/15 bg-background/80 px-3.5 text-[0.82rem] font-medium text-primary transition-colors hover:border-primary/40 hover:bg-background"
                  >
                    <TagIcon tag={tag} className="size-3.5" strokeWidth={1.9} />
                    {TAGS[tag].label}
                  </ExplorerLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[30rem]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[15rem] rounded-b-[2.5rem] border-[6px] border-background bg-peach-soft shadow-[0_40px_80px_-40px_rgb(116_56_48/0.6)]">
            <Image
              src="/images/fotos/brunch-mesa-verde.webp"
              alt="Mesa de brunch de Limona con bowls de açaí, waffles, tostadas y jugos"
              fill
              sizes="(min-width: 1024px) 30rem, 90vw"
              className="object-cover"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <Stamp
            id="hero"
            center="monkey"
            className="absolute -top-5 -right-2 w-28 rounded-full bg-cream sm:-right-6 sm:w-36"
          />
          <FeaturedSheet />
        </div>
      </div>
    </section>
  );
}
