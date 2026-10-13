"use client";

import type { ReactNode } from "react";
import { ShoppingBag } from "lucide-react";

import { summarizeCart, useCart } from "@/components/cart/cart-provider";
import { useCartLines } from "@/components/cart/cart-store";
import { Button } from "@/components/ui/button";
import type { LocationId } from "@/lib/site";
import { cn } from "@/lib/utils";

export function CartButton() {
  const { openCart } = useCart();
  const count = summarizeCart(useCartLines()).count;

  return (
    <Button
      type="button"
      onClick={() => openCart()}
      className="h-10 gap-2 rounded-full px-3.5 sm:px-4"
      aria-label={count > 0 ? `Ver tu pedido, ${count} productos` : "Ver tu pedido"}
    >
      <ShoppingBag className="size-4" />
      <span className="hidden sm:inline">Tu pedido</span>
      <span
        className={cn(
          "grid min-w-5 place-items-center rounded-full px-1.5 text-[0.7rem] font-semibold tabular-nums",
          count > 0 ? "bg-apricot text-primary" : "bg-primary-foreground/15 text-primary-foreground",
        )}
      >
        {count}
      </span>
    </Button>
  );
}

export function OpenCartButton({
  children,
  location,
  className,
  variant = "default",
}: {
  children: ReactNode;
  location?: LocationId;
  className?: string;
  variant?: "default" | "outline";
}) {
  const { openCart } = useCart();
  return (
    <Button type="button" variant={variant} onClick={() => openCart(location)} className={className}>
      {children}
    </Button>
  );
}
