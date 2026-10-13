import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { ProductDetail, ProductDetailFromUrl } from "@/components/product/product-detail";
import { formatGrams } from "@/lib/format";
import { getProduct, getSection, PRODUCTS, relatedProducts } from "@/lib/menu";
import { defaultConfig, kcalOf, nutrientsFor } from "@/lib/nutrition";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/carta/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Ficha no encontrada" };
  const nutrients = nutrientsFor(product, defaultConfig(product));
  const description = `${product.description} ${kcalOf(nutrients)} kcal y ${formatGrams(nutrients.protein)} g de proteína por porción, con ingredientes y alérgenos a la vista.`;
  return {
    title: product.name,
    description,
    openGraph: {
      title: `${product.name} · Limona Market`,
      description,
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: SITE.description }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/carta/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const section = getSection(product.section);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pt-10 lg:pb-32">
      <nav aria-label="Ruta de navegación">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <li>
            <Link
              href="/#carta"
              className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5" />
              La carta
            </Link>
          </li>
          <li aria-hidden="true" className="text-primary/30">
            /
          </li>
          <li className="text-muted-foreground">{section?.label}</li>
          <li aria-hidden="true" className="text-primary/30">
            /
          </li>
          <li aria-current="page" className="font-medium text-primary">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="mt-6 lg:mt-8">
        <Suspense fallback={<ProductDetail product={product} config={defaultConfig(product)} />}>
          <ProductDetailFromUrl product={product} />
        </Suspense>
      </div>

      <section aria-labelledby="relacionados" className="mt-24 border-t border-border pt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 id="relacionados" className="display text-3xl text-primary sm:text-4xl">
            Sigue <span className="accent text-ember">explorando.</span>
          </h2>
          <Link
            href="/#carta"
            className="inline-flex items-center gap-2 text-sm font-medium text-ember transition-colors hover:text-primary"
          >
            Toda la carta
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
          {relatedProducts(product).map((item) => (
            <ProductCard key={item.slug} product={item} config={defaultConfig(item)} />
          ))}
        </div>
      </section>
    </div>
  );
}
