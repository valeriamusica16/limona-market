import Image from "next/image";
import { CookingPot, Leaf, Sun, Users } from "lucide-react";

import { Stamp } from "@/components/brand/stamp";
import { SectionHeading } from "@/components/site/section-heading";

const PILLARS = [
  {
    icon: Leaf,
    title: "Ingredientes conscientes",
    text: "Harina de almendras y de avena, stevia y fruta fresca en lugar de azúcares añadidos.",
  },
  {
    icon: CookingPot,
    title: "Hecho en casa",
    text: "Sopas, hummus, granolas, panes y repostería que prepara nuestro propio equipo.",
  },
  {
    icon: Sun,
    title: "Balance todo el día",
    text: "Brunch desde las 8:00 a. m., bowls de almuerzo desde el mediodía y postres para cerrar.",
  },
  {
    icon: Users,
    title: "Para toda la manada",
    text: "Opciones keto, sin gluten y vegetarianas, y un Mini Mundo Limona para los más pequeños.",
  },
];

export function Story() {
  return (
    <section id="historia" className="overflow-hidden bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <SectionHeading
            number="01"
            label="Nuestra historia"
            title="Feeling good"
            accent="inside out."
            lead="En Limona, comer bien se siente como un plan y no como una dieta: brunch sin afán, almuerzos llenos de color y postres que se disfrutan. Alimentos honestos, balanceados y nutritivos, servidos en un lugar al que provoca volver."
          />
          <blockquote className="mt-8 border-l-2 border-tangerine pl-5">
            <p className="accent text-2xl text-primary sm:text-[1.7rem]">“Brindamos por el bienestar de lo real.”</p>
          </blockquote>
          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-peach text-primary">
                  <pillar.icon className="size-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-medium text-primary">{pillar.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl pb-16 lg:pb-0">
          <div className="relative aspect-[5/6] w-[82%] overflow-hidden rounded-[2.5rem] bg-peach-soft">
            <Image
              src="/images/fotos/brindis.webp"
              alt="Amigas brindando con jugos naturales frente a waffles y tostadas en Limona"
              fill
              sizes="(min-width: 1024px) 30rem, 80vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-0 aspect-square w-[52%] overflow-hidden rounded-[2rem] border-[6px] border-cream bg-peach-soft lg:-bottom-10">
            <Image
              src="/images/fotos/bowls-almuerzo.webp"
              alt="Bowls de almuerzo de Limona vistos desde arriba"
              fill
              sizes="(min-width: 1024px) 18rem, 50vw"
              className="object-cover"
            />
          </div>
          <Stamp
            id="manada"
            text="Súmate a la manada · @limona.market · "
            className="absolute top-6 right-[4%] w-28 rounded-full bg-cream sm:w-32"
          />
        </div>
      </div>
    </section>
  );
}
