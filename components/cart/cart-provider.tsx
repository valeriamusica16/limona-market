"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { addToCart, type CartLine } from "@/components/cart/cart-store";
import { ALLERGENS, getProduct, type Allergen } from "@/lib/menu";
import { allergensFor, choicesFor, imageFor, priceFor, type ProductConfig } from "@/lib/nutrition";
import type { LocationId } from "@/lib/site";

type CartContextValue = {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  openCart: (location?: LocationId) => void;
  addItem: (slug: string, config: ProductConfig, quantity?: number) => void;
  locationId: LocationId;
  setLocationId: (location: LocationId) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [locationId, setLocationId] = useState<LocationId>("avignon");

  const openCart = useCallback((location?: LocationId) => {
    if (location) setLocationId(location);
    setOpen(true);
  }, []);

  const addItem = useCallback((slug: string, config: ProductConfig, quantity = 1) => {
    const product = getProduct(slug);
    if (!product) return;
    addToCart(slug, config, quantity);
    const detail = [quantity > 1 ? `${quantity} unidades` : "", ...choicesFor(product, config)]
      .filter(Boolean)
      .join(" · ");
    toast.success(`${product.name} está en tu pedido`, {
      description: detail || undefined,
      action: { label: "Ver pedido", onClick: () => setOpen(true) },
    });
  }, []);

  const value = useMemo(
    () => ({ isOpen, setOpen, openCart, addItem, locationId, setLocationId }),
    [isOpen, openCart, addItem, locationId],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
}

export function summarizeCart(lines: readonly CartLine[]) {
  const items = lines.flatMap((line) => {
    const product = getProduct(line.slug);
    if (!product) return [];
    const unitPrice = priceFor(product, line.config);
    return [
      {
        line,
        product,
        unitPrice,
        image: imageFor(product, line.config),
        total: unitPrice * line.quantity,
        choices: choicesFor(product, line.config),
        allergens: allergensFor(product, line.config),
      },
    ];
  });

  const allergens = new Set<Allergen>(items.flatMap((item) => item.allergens));

  return {
    items,
    count: items.reduce((total, item) => total + item.line.quantity, 0),
    total: items.reduce((total, item) => total + item.total, 0),
    allergens: ALLERGENS.filter((allergen) => allergens.has(allergen)),
  };
}
