"use client";

import { Plus } from "lucide-react";

import { useCart } from "@/components/cart/cart-provider";
import { Button } from "@/components/ui/button";
import type { ProductConfig } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

export function QuickAddButton({
  slug,
  name,
  config,
  className,
}: {
  slug: string;
  name: string;
  config: ProductConfig;
  className?: string;
}) {
  const { addItem } = useCart();
  return (
    <Button
      type="button"
      size="icon-lg"
      onClick={() => addItem(slug, config)}
      className={cn("relative z-10 size-10 rounded-full", className)}
      aria-label={`Añadir ${name} al pedido`}
    >
      <Plus className="size-4" />
    </Button>
  );
}
