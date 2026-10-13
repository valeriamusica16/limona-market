import { formatPrice } from "@/lib/format";

export type DeliveryMode = "pickup" | "delivery";

export type OrderLineSummary = {
  name: string;
  quantity: number;
  total: number;
  choices: string[];
};

export type OrderDetails = {
  lines: OrderLineSummary[];
  total: number;
  delivery: DeliveryMode;
  locationName: string;
  name: string;
  address: string;
  notes: string;
};

export function buildOrderMessage(order: OrderDetails) {
  const lines = order.lines.map((line) => {
    const head = `• ${line.quantity} × ${line.name} — ${formatPrice(line.total)}`;
    return line.choices.length > 0 ? `${head}\n   ${line.choices.join(" · ")}` : head;
  });

  const greeting =
    order.delivery === "pickup"
      ? `¡Hola, Limona ${order.locationName}! Quiero hacer un pedido para recoger en la sede:`
      : `¡Hola, Limona ${order.locationName}! Quiero hacer un pedido a domicilio:`;

  const parts = [greeting, "", ...lines, "", `Total: ${formatPrice(order.total)}`];

  if (order.delivery === "delivery" && order.address) parts.push(`Dirección: ${order.address}`);
  if (order.name) parts.push(`Nombre: ${order.name}`);
  if (order.notes) parts.push(`Notas: ${order.notes}`);

  return parts.join("\n");
}
