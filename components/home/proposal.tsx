import {
  BadgeCheck,
  Heart,
  LayoutTemplate,
  MessageCircle,
  MonitorSmartphone,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";

import { Monkey } from "@/components/brand/logo";
import { SectionHeading } from "@/components/site/section-heading";
import { PRODUCTS } from "@/lib/menu";
import { SITE } from "@/lib/site";

const DELIVERABLES: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MonitorSmartphone,
    title: "Web completa con su identidad",
    text: "Historia de la marca, sedes, horarios y pedidos en un sitio rápido, pensado primero para el celular.",
  },
  {
    icon: SlidersHorizontal,
    title: "Carta y Market explorables",
    text: "Filtros por momento del día y por estilo de alimentación: sin azúcar añadida, sin gluten, keto, vegano y más.",
  },
  {
    icon: BadgeCheck,
    title: "Fichas claras y confiables",
    text: "Ingredientes, alérgenos, trazas e información nutricional de cada plato, revisados por una nutricionista funcional.",
  },
  {
    icon: MessageCircle,
    title: "Pedidos a su manera",
    text: "Pedido por WhatsApp a cada sede, enlace a Menüpp y, si lo desean, una tienda WooCommerce para el Market.",
  },
  {
    icon: LayoutTemplate,
    title: "Autoadministrable",
    text: "En WordPress y WooCommerce: el equipo puede cambiar precios, fotos, platos y horarios sin depender de nadie.",
  },
  {
    icon: Heart,
    title: "Comunicación desde el disfrute",
    text: "Textos que educan sin culpa ni prohibiciones, alineados con el bienestar real que Limona ya comunica.",
  },
];

const NEXT_STEPS = [
  { title: "Revisar esta muestra", text: "Una conversación para ajustar estructura, tono y prioridades." },
  { title: "Recetas y gramajes", text: "Recolectar las recetas reales y las porciones de cada plato." },
  { title: "Fichas validadas", text: "Calcular y validar nutrición, alérgenos y etiquetas plato por plato." },
  { title: "Publicar y capacitar", text: "Lanzar la web y enseñarle al equipo a mantenerla al día." },
];

export function Proposal() {
  return (
    <section id="propuesta" className="relative overflow-hidden bg-primary py-20 text-primary-foreground sm:py-28">
      <Monkey className="pointer-events-none absolute -right-10 -bottom-10 w-72 text-primary-foreground/5 sm:w-96" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          number="08"
          label="La propuesta"
          title="Una web que"
          accent="trabaja para Limona."
          lead="Esta muestra es un adelanto, sin compromiso, de lo que puede ser el sitio de Limona Market: todo lo que ven aquí se construye con su carta real y se convierte en una web que pueden administrar ustedes mismos."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DELIVERABLES.map((item) => (
            <li key={item.title} className="rounded-3xl border border-primary-foreground/10 bg-primary-foreground/[0.04] p-6">
              <item.icon className="size-6 text-apricot" strokeWidth={1.5} />
              <h3 className="mt-5 text-lg font-medium">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{item.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow text-apricot">Próximos pasos</p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {NEXT_STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-4 rounded-2xl bg-primary-foreground/[0.06] p-5">
                  <span className="display text-3xl text-apricot tabular-nums">{index + 1}</span>
                  <div>
                    <p className="font-medium">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-primary-foreground/70">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="rounded-3xl bg-cream p-6 text-foreground sm:p-8">
            <p className="eyebrow text-ember">Sobre esta muestra</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li>
                Los {PRODUCTS.length} platos y productos, sus precios, opciones y fotos vienen de la carta de Limona en
                Menüpp, consultada en octubre de 2026.
              </li>
              <li>
                Ingredientes, alérgenos e información nutricional son estimaciones para ilustrar la propuesta. En la web
                final se calculan con las recetas y los gramajes reales.
              </li>
              <li>Los horarios se tomaron de Menüpp; el horario de los festivos está por confirmar.</li>
            </ul>
            <div className="mt-6 flex items-center gap-4 border-t border-border pt-6">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-peach text-primary">
                <span className="display text-xl">VS</span>
              </span>
              <div>
                <p className="font-medium text-primary">{SITE.author.name}</p>
                <p className="text-sm text-muted-foreground">{SITE.author.role}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-foreground/80">
              Una propuesta que une las dos miradas: criterio nutricional para comunicar sin culpa y desarrollo web para
              que todo sea fácil de usar y de administrar.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
