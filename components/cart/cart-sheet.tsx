"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bike, Minus, Plus, Store, Trash2 } from "lucide-react";

import { AllergenIcon, WhatsAppIcon } from "@/components/brand/icons";
import { Monkey } from "@/components/brand/logo";
import { summarizeCart, useCart } from "@/components/cart/cart-provider";
import { clearCart, setLineQuantity, useCartLines } from "@/components/cart/cart-store";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useNow } from "@/hooks/use-now";
import { formatPrice } from "@/lib/format";
import { getOpeningStatus } from "@/lib/hours";
import { ALLERGEN_LABELS } from "@/lib/menu";
import { buildOrderMessage, type DeliveryMode } from "@/lib/order";
import { LOCATIONS, SITE, getLocation, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const DELIVERY_OPTIONS = [
  { id: "pickup", label: "Recoger en la sede", icon: Store },
  { id: "delivery", label: "Domicilio", icon: Bike },
] as const;

const FIELD =
  "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/25";

const CHOICE =
  "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[0.82rem] font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40";

function EmptyCart() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 pb-10 text-center">
      <div className="grid size-40 place-items-center rounded-full bg-peach-soft">
        <Monkey className="w-24 text-primary" />
      </div>
      <p className="display mt-7 text-2xl text-primary">Tu bolsa está vacía</p>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
        Añade platos de la carta o productos del Market y envía el pedido a la sede que prefieras.
      </p>
      <SheetClose asChild>
        <Button asChild size="lg" className="mt-7 h-11 rounded-full px-6">
          <Link href="/#carta">
            Ver la carta
            <ArrowRight />
          </Link>
        </Button>
      </SheetClose>
    </div>
  );
}

export function CartSheet() {
  const { isOpen, setOpen, locationId, setLocationId } = useCart();
  const lines = useCartLines();
  const summary = summarizeCart(lines);
  const now = useNow();
  const [delivery, setDelivery] = useState<DeliveryMode>("pickup");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const fieldId = useId();
  const location = getLocation(locationId);

  const message = buildOrderMessage({
    lines: summary.items.map((item) => ({
      name: item.product.name,
      quantity: item.line.quantity,
      total: item.total,
      choices: item.choices,
    })),
    total: summary.total,
    delivery,
    locationName: location.name,
    name: name.trim(),
    address: address.trim(),
    notes: notes.trim(),
  });

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent closeLabel="Cerrar pedido" className="sm:max-w-[28rem]">
        <div className="border-b border-border px-6 pt-6 pb-5">
          <p className="eyebrow text-ember">Tu pedido</p>
          <SheetTitle className="display mt-2 text-[1.7rem] text-primary">
            {summary.count === 0
              ? "Aún no hay nada"
              : `${summary.count} ${summary.count === 1 ? "producto" : "productos"}`}
          </SheetTitle>
          <SheetDescription className="mt-1">Elige la sede y envíalo listo por WhatsApp.</SheetDescription>
        </div>

        {summary.items.length === 0 ? (
          <EmptyCart />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <ul className="space-y-3">
                {summary.items.map(({ line, product, image, total: lineTotal, choices }) => (
                  <li key={line.key} className="flex gap-3 rounded-2xl border border-border bg-card p-3">
                    <Link
                      href={`/carta/${product.slug}`}
                      onClick={() => setOpen(false)}
                      className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-peach-soft outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
                      aria-label={`Ver la ficha de ${product.name}`}
                    >
                      <Image src={image} alt="" fill sizes="64px" className="object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-primary">{product.name}</p>
                          {choices.length > 0 ? (
                            <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{choices.join(" · ")}</p>
                          ) : null}
                        </div>
                        <p className="shrink-0 text-sm font-medium tabular-nums">{formatPrice(lineTotal)}</p>
                      </div>
                      <div className="mt-2 flex justify-end">
                        <div className="flex items-center rounded-full border border-border">
                          <button
                            type="button"
                            onClick={() => setLineQuantity(line.key, line.quantity - 1)}
                            className="grid size-7 place-items-center rounded-full text-foreground/70 transition-colors outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/40"
                            aria-label={line.quantity === 1 ? `Quitar ${product.name}` : `Restar un ${product.name}`}
                          >
                            {line.quantity === 1 ? <Trash2 className="size-3.5" /> : <Minus className="size-3.5" />}
                          </button>
                          <span className="min-w-5 text-center text-xs font-medium tabular-nums" aria-live="polite">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setLineQuantity(line.key, line.quantity + 1)}
                            className="grid size-7 place-items-center rounded-full text-foreground/70 transition-colors outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/40"
                            aria-label={`Sumar un ${product.name}`}
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs text-muted-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-primary"
                >
                  Vaciar pedido
                </button>
              </div>

              {summary.allergens.length > 0 ? (
                <div className="mt-5 rounded-2xl bg-peach-soft p-4">
                  <p className="text-xs font-medium text-primary">Tu pedido contiene</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {summary.allergens.map((allergen) => (
                      <li
                        key={allergen}
                        className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-1 text-[0.72rem] text-primary"
                      >
                        <AllergenIcon allergen={allergen} className="size-3.5" strokeWidth={1.75} />
                        {ALLERGEN_LABELS[allergen]}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-[0.72rem] leading-relaxed text-muted-foreground">
                    ¿Tienes alguna restricción? Cuéntanos en las notas y la cocina lo tiene en cuenta.
                  </p>
                </div>
              ) : null}

              <fieldset className="mt-6">
                <legend className="eyebrow text-muted-foreground">Sede</legend>
                <div className="mt-3 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2" role="radiogroup" aria-label="Sede">
                  {LOCATIONS.map((option) => {
                    const active = option.id === locationId;
                    const status = now ? getOpeningStatus(now) : null;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setLocationId(option.id)}
                        className={cn(
                          CHOICE,
                          "flex-col items-start gap-0.5",
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-primary/15 text-foreground/80 hover:border-primary/40",
                        )}
                      >
                        {option.name}
                        <span
                          className={cn(
                            "text-[0.7rem] font-normal",
                            active ? "text-primary-foreground/70" : "text-muted-foreground",
                          )}
                        >
                          {status ? (status.isOpen ? "Abierto ahora" : "Cerrado ahora") : option.area}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="mt-5">
                <legend className="eyebrow text-muted-foreground">Entrega</legend>
                <div className="mt-3 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2" role="radiogroup" aria-label="Tipo de entrega">
                  {DELIVERY_OPTIONS.map((option) => {
                    const active = delivery === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setDelivery(option.id)}
                        className={cn(
                          CHOICE,
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-primary/15 text-foreground/80 hover:border-primary/40",
                        )}
                      >
                        <option.icon className="size-4 shrink-0" strokeWidth={1.6} />
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 space-y-2.5">
                  <label htmlFor={`${fieldId}-name`} className="sr-only">
                    Tu nombre
                  </label>
                  <input
                    id={`${fieldId}-name`}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Tu nombre"
                    autoComplete="name"
                    className={FIELD}
                  />
                  {delivery === "delivery" ? (
                    <>
                      <label htmlFor={`${fieldId}-address`} className="sr-only">
                        Dirección de entrega
                      </label>
                      <input
                        id={`${fieldId}-address`}
                        value={address}
                        onChange={(event) => setAddress(event.target.value)}
                        placeholder="Dirección de entrega"
                        autoComplete="street-address"
                        className={FIELD}
                      />
                    </>
                  ) : null}
                  <label htmlFor={`${fieldId}-notes`} className="sr-only">
                    Notas para la cocina
                  </label>
                  <textarea
                    id={`${fieldId}-notes`}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Notas (opcional): alergias, sin cebolla, para llevar…"
                    rows={2}
                    className={cn(FIELD, "resize-none")}
                  />
                </div>
              </fieldset>
            </div>

            <div className="border-t border-border bg-cream px-6 pt-4 pb-6">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-medium text-primary">Total</p>
                <p className="text-2xl font-medium tracking-tight text-primary tabular-nums">
                  {formatPrice(summary.total)}
                </p>
              </div>
              <Button asChild size="lg" className="mt-4 h-12 w-full rounded-full text-[0.95rem]">
                <a href={whatsappUrl(location.whatsapp, message)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-[1.1rem]" />
                  Enviar a {location.name}
                </a>
              </Button>
              <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
                Se abre WhatsApp con el pedido listo.{" "}
                <a
                  href={SITE.orderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-primary underline decoration-primary/30 underline-offset-4"
                >
                  También puedes pedir en Menüpp
                  <ArrowUpRight className="size-3" />
                </a>
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
