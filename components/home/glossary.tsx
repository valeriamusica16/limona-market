import { ArrowRight, CandyOff, Cherry, Flame, Leaf, Nut, ShieldAlert, Sparkles, Wheat } from "lucide-react";

import { Monkey } from "@/components/brand/logo";
import { ExplorerLink } from "@/components/home/explorer-link";
import { SectionHeading } from "@/components/site/section-heading";
import type { TagId } from "@/lib/menu";

type Term = {
  icon: typeof Leaf;
  term: string;
  text: string;
  link?: { label: string; tags?: TagId[]; query?: string };
};

const TERMS: Term[] = [
  {
    icon: Nut,
    term: "Harina de almendras",
    text: "Almendra molida, sin trigo. Tiene muchos menos carbohidratos que la harina tradicional y aporta grasas insaturadas, fibra y vitamina E. Es la base de los bagels, tortillas y treats keto.",
    link: { label: "Ver productos con almendra", query: "almendras" },
  },
  {
    icon: Wheat,
    term: "Harina de avena",
    text: "Avena molida con fibra soluble, base de todos los waffles. La avena se declara junto a los cereales con gluten: si eres celíaco, pregúntanos antes de pedir.",
    link: { label: "Ver productos con avena", query: "avena" },
  },
  {
    icon: Leaf,
    term: "Stevia",
    text: "Endulzante de origen vegetal sin calorías. Con ella endulzamos la repostería sana y la mermelada, sin sumar azúcar.",
    link: { label: "Ver productos con stevia", query: "stevia" },
  },
  {
    icon: CandyOff,
    term: "Sin azúcar añadida",
    text: "No es lo mismo que «sin azúcar». Significa que no agregamos azúcar, panela, miel ni jarabes: los azúcares de la ficha vienen naturalmente de la fruta, la leche o los vegetales.",
    link: { label: "Filtrar sin azúcar añadida", tags: ["sin-azucar-anadida"] },
  },
  {
    icon: Flame,
    term: "Keto",
    text: "Estilo de alimentación con muy pocos carbohidratos y más grasas. Marcamos keto lo que tiene pocos carbohidratos netos por porción (carbohidratos menos fibra) y no lleva azúcar añadida.",
    link: { label: "Filtrar keto", tags: ["keto"] },
  },
  {
    icon: Sparkles,
    term: "Colágeno hidrolizado",
    text: "Proteína en polvo que se disuelve fácil en bebidas y bowls. Suma proteína, pero es de origen animal: por eso lo que lo lleva no aparece como vegetariano.",
    link: { label: "Ver productos con colágeno", query: "colágeno" },
  },
  {
    icon: Cherry,
    term: "Açaí",
    text: "Fruto amazónico de color morado intenso. Aporta fibra, grasas insaturadas y antocianinas, y es la base cremosa de los bowls y de algunos smoothies.",
    link: { label: "Ver productos con açaí", query: "açaí" },
  },
  {
    icon: ShieldAlert,
    term: "Trazas",
    text: "«Puede contener trazas» significa que el ingrediente no está en la receta, pero la preparación comparte cocina con él. Si tienes una alergia severa, cuéntanos siempre antes de pedir.",
  },
];

export function Glossary() {
  return (
    <section id="ingredientes" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            number="05"
            label="Ingredientes claros"
            title="Comer bien es"
            accent="entender lo que comes."
            lead="Un glosario corto, escrito por una nutricionista, para que cada etiqueta de la carta se entienda a la primera. Sin culpa, sin promesas milagrosas: información para elegir con libertad."
          />
          <Monkey className="hidden w-40 text-primary/80 lg:block" />
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TERMS.map((item) => (
            <li key={item.term} className="flex flex-col rounded-3xl border border-border bg-card p-5 sm:p-6">
              <span className="grid size-11 place-items-center rounded-2xl bg-peach-soft text-primary">
                <item.icon className="size-5" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 text-lg font-medium text-primary">{item.term}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              {item.link ? (
                <ExplorerLink
                  tags={item.link.tags}
                  query={item.link.query}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-ember transition-colors hover:text-primary"
                >
                  {item.link.label}
                  <ArrowRight className="size-3.5" />
                </ExplorerLink>
              ) : (
                <p className="mt-auto pt-5 text-xs leading-relaxed text-primary">
                  Nuestros platos pueden contener canela, nueces y otros frutos secos.
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
