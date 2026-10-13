import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { InstagramIcon, WhatsAppIcon } from "@/components/brand/icons";
import { Lockup, Monkey } from "@/components/brand/logo";
import { OPENING_HOURS, formatRange } from "@/lib/hours";
import { LOCATIONS, NAV_LINKS, SITE, mapsUrl, whatsappUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <Monkey className="pointer-events-none absolute -right-6 bottom-6 w-56 text-primary-foreground/[0.07] sm:w-72" />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Lockup className="h-14 text-primary-foreground" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-primary-foreground/75">
              Brunch, almuerzo, postres y productos para llevar en {SITE.city}. Feeling good inside out.
            </p>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-4 py-2 text-sm font-medium transition-colors hover:bg-primary-foreground/10"
            >
              <InstagramIcon className="size-4" />
              {SITE.instagramHandle}
            </a>
          </div>

          <div>
            <p className="eyebrow text-apricot">Explora</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-apricot">Sedes</p>
            <ul className="mt-5 space-y-4 text-sm">
              {LOCATIONS.map((location) => (
                <li key={location.id}>
                  <a
                    href={mapsUrl(location)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium transition-colors hover:text-apricot"
                  >
                    {location.name}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                  <p className="text-primary-foreground/65">{location.area}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-5 space-y-1 text-xs text-primary-foreground/65">
              {OPENING_HOURS.map((schedule) => (
                <div key={schedule.kind} className="flex flex-wrap gap-x-2">
                  <dt>{schedule.label}</dt>
                  <dd className="tabular-nums">{formatRange(schedule)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="eyebrow text-apricot">Pedidos</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {LOCATIONS.map((location) => (
                <li key={location.id}>
                  <a
                    href={whatsappUrl(location.whatsapp, `¡Hola, Limona ${location.name}!`)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    <WhatsAppIcon className="size-4" />
                    {location.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={SITE.orderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  Domicilios en Menüpp
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-primary-foreground/15 pt-6 text-xs leading-relaxed text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Muestra de propuesta web para {SITE.fullName}, preparada por{" "}
            <span className="font-medium text-primary-foreground/85">{SITE.author.name}</span> · {SITE.author.role}.
          </p>
          <p>Carta, precios y fotos tomados de Menüpp. Valores nutricionales estimados.</p>
        </div>
      </div>
    </footer>
  );
}
