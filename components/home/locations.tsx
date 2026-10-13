"use client";

import Image from "next/image";
import { Clock, Navigation, Phone, ShoppingBag } from "lucide-react";

import { WhatsAppIcon } from "@/components/brand/icons";
import { OpenCartButton } from "@/components/cart/cart-buttons";
import { SectionHeading } from "@/components/site/section-heading";
import { useNow } from "@/hooks/use-now";
import { formatRange, getOpeningStatus, OPENING_HOURS } from "@/lib/hours";
import { cn } from "@/lib/utils";
import { directionsUrl, LOCATIONS, whatsappUrl, type Location } from "@/lib/site";

function StatusChip() {
  const now = useNow();
  if (!now) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-background/95 px-3 py-1 text-xs font-medium text-primary">
        <Clock className="size-3.5" />
        Lunes a sábado, 8:00 a. m. – 8:00 p. m.
      </span>
    );
  }
  const status = getOpeningStatus(now);
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-background/95 px-3 py-1 text-xs font-medium text-primary">
      <span
        aria-hidden="true"
        className={cn("size-2 rounded-full", status.isOpen ? "bg-[#4f9a3a] shadow-[0_0_0_3px_#4f9a3a33]" : "bg-ember")}
      />
      {status.message}
    </span>
  );
}

function TodayRows() {
  const now = useNow();
  const today = now ? getOpeningStatus(now).todayKind : null;
  return (
    <dl className="divide-y divide-border rounded-2xl border border-border bg-background">
      {OPENING_HOURS.map((schedule) => (
        <div
          key={schedule.kind}
          className={cn(
            "flex items-center justify-between gap-3 px-4 py-2.5 text-sm",
            today === schedule.kind && "font-medium text-primary",
          )}
        >
          <dt>
            {schedule.label}
            {today === schedule.kind ? (
              <span className="ml-2 rounded-full bg-peach px-2 py-0.5 text-[0.66rem] text-primary">Hoy</span>
            ) : null}
          </dt>
          <dd className="text-right tabular-nums">{formatRange(schedule)}</dd>
        </div>
      ))}
    </dl>
  );
}

function LocationCard({ location }: { location: Location }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card">
      <div className="relative aspect-[16/10] bg-peach-soft">
        <Image
          src={location.photo}
          alt={`Platos y bebidas de Limona ${location.name}`}
          fill
          sizes="(min-width: 768px) 40rem, 100vw"
          className="object-cover"
        />
        <div className="absolute top-4 left-4">
          <StatusChip />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <p className="eyebrow text-ember">{location.area}</p>
        <h3 className="display mt-2 text-3xl text-primary">{location.name}</h3>
        <a
          href={`tel:+${location.whatsapp}`}
          className="mt-2 inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <Phone className="size-3.5" />
          {location.phoneLabel}
        </a>
        <div className="mt-5">
          <TodayRows />
        </div>
        <div className="mt-auto grid grid-cols-1 gap-2.5 pt-6 min-[420px]:grid-cols-2">
          <OpenCartButton location={location.id} className="h-11 rounded-full min-[420px]:col-span-2">
            <ShoppingBag />
            Pedir a esta sede
          </OpenCartButton>
          <a
            href={whatsappUrl(location.whatsapp, `¡Hola, Limona ${location.name}! Tengo una pregunta.`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary/20 px-4 text-sm font-medium text-primary transition-colors hover:bg-secondary"
          >
            <WhatsAppIcon className="size-4" />
            Escribir
          </a>
          <a
            href={directionsUrl(location)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary/20 px-4 text-sm font-medium text-primary transition-colors hover:bg-secondary"
          >
            <Navigation className="size-4" />
            Cómo llegar
          </a>
        </div>
      </div>
    </article>
  );
}

export function Locations() {
  return (
    <section id="sedes" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="07"
          label="Sedes"
          title="Dos sedes,"
          accent="la misma manada."
          lead="Brunch desde las 8:00 a. m. en Distrito Avignon y en Mall del Este. El estado de abierto o cerrado se calcula en vivo con la hora de Medellín, incluidos los festivos de Colombia."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {LOCATIONS.map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </div>
      </div>
    </section>
  );
}
