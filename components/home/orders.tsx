import { CheckCheck, ExternalLink, MapPin, ShoppingBag } from "lucide-react";

import { WhatsAppIcon } from "@/components/brand/icons";
import { Monkey } from "@/components/brand/logo";
import { OpenCartButton } from "@/components/cart/cart-buttons";
import { SectionHeading } from "@/components/site/section-heading";
import { getProduct } from "@/lib/menu";
import { choicesFor, normalizeConfig, priceFor } from "@/lib/nutrition";
import { buildOrderMessage, type OrderLineSummary } from "@/lib/order";
import { LOCATIONS, SITE } from "@/lib/site";

const STEPS = [
  {
    icon: ShoppingBag,
    title: "Arma tu pedido",
    text: "Desde la carta, el Market o tu bowl a tu estilo, con las opciones que prefieras.",
  },
  {
    icon: MapPin,
    title: "Elige sede y entrega",
    text: "Distrito Avignon o Mall del Este, para recoger en la sede o a domicilio.",
  },
  {
    icon: WhatsAppIcon,
    title: "Envíalo por WhatsApp",
    text: "El mensaje sale listo al número de la sede, con cada plato, sus opciones y el total.",
  },
];

const SAMPLE: { slug: string; quantity: number; config: Record<string, string[]> }[] = [
  { slug: "bowl-mediterraneo", quantity: 1, config: { proteina: ["pechuga"] } },
  { slug: "after-workout", quantity: 1, config: { adiciones: ["proteina-iso"] } },
  { slug: "cheesecake-keto", quantity: 2, config: {} },
];

function sampleMessage() {
  const lines: OrderLineSummary[] = SAMPLE.flatMap((item) => {
    const product = getProduct(item.slug);
    if (!product) return [];
    const config = normalizeConfig(product, item.config);
    return [
      {
        name: product.name,
        quantity: item.quantity,
        total: priceFor(product, config) * item.quantity,
        choices: choicesFor(product, config),
      },
    ];
  });
  return buildOrderMessage({
    lines,
    total: lines.reduce((sum, line) => sum + line.total, 0),
    delivery: "pickup",
    locationName: LOCATIONS[0].name,
    name: "Mariana",
    address: "",
    notes: "Sin cebolla en el bowl, por favor.",
  });
}

export function Orders() {
  return (
    <section id="pedidos" className="overflow-hidden bg-peach py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-8">
        <div>
          <SectionHeading
            number="06"
            label="Pedidos"
            title="Pide como"
            accent="prefieras."
            lead="Arma tu pedido en la web, elige la sede y envíalo por WhatsApp con todo el detalle. Y si prefieres pagar en línea, su Menüpp sigue a un clic."
          />
          <ol className="mt-10 space-y-5">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-background text-primary">
                  <step.icon className="size-5" strokeWidth={1.6} />
                  <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-primary text-[0.65rem] font-medium text-primary-foreground tabular-nums">
                    {index + 1}
                  </span>
                </span>
                <div>
                  <p className="font-medium text-primary">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-primary/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-3 min-[420px]:flex-row">
            <OpenCartButton className="h-12 rounded-full px-6 text-[0.95rem]">
              <ShoppingBag />
              Ver mi pedido
            </OpenCartButton>
            <a
              href={SITE.orderUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary/25 bg-background/60 px-6 text-[0.95rem] font-medium text-primary transition-colors hover:bg-background"
            >
              Pedir en Menüpp
              <ExternalLink className="size-4" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-[2rem] border-[6px] border-background bg-[#efe4d8] shadow-[0_40px_80px_-40px_rgb(116_56_48/0.6)]">
            <div className="flex items-center gap-3 bg-primary px-4 py-3 text-primary-foreground">
              <span className="grid size-10 place-items-center rounded-full bg-peach text-primary">
                <Monkey className="w-7" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">Limona · {LOCATIONS[0].name}</p>
                <p className="text-xs text-primary-foreground/70">{LOCATIONS[0].phoneLabel}</p>
              </div>
            </div>
            <div className="space-y-3 p-4 text-[0.82rem] leading-relaxed">
              <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#dcf1c8] px-3.5 py-2.5 text-[#20301a] shadow-sm">
                <p className="whitespace-pre-wrap">{sampleMessage()}</p>
                <p className="mt-1 flex items-center justify-end gap-1 text-[0.68rem] text-[#20301a]/60">
                  10:24 a. m.
                  <CheckCheck className="size-3.5 text-[#3b82f6]" />
                </p>
              </div>
              <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-background px-3.5 py-2.5 text-foreground shadow-sm">
                <p>¡Hola, Mariana! Ya recibimos tu pedido. Te avisamos cuando esté listo para recoger.</p>
                <p className="mt-1 text-right text-[0.68rem] text-muted-foreground">10:25 a. m.</p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-primary/70">Ejemplo del mensaje que genera la web</p>
        </div>
      </div>
    </section>
  );
}
