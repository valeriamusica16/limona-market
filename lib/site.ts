export const SITE = {
  name: "Limona",
  fullName: "Limona Market",
  tagline: "Eat good · Feel better",
  url: "https://limona-market.picayune-iridium-9ab.workers.dev",
  description:
    "Brunch, almuerzo, postres y productos para llevar en Medellín, con ingredientes, alérgenos e información nutricional claros en cada plato.",
  city: "Medellín",
  timeZone: "America/Bogota",
  instagramHandle: "@limona.market",
  instagramUrl: "https://www.instagram.com/limona.market",
  orderUrl: "https://menupp.co/limona/order",
  author: {
    name: "Valeria Sarmiento",
    role: "Nutricionista funcional y desarrolladora web",
  },
} as const;

export type LocationId = "avignon" | "este";

export type Location = {
  id: LocationId;
  name: string;
  area: string;
  phoneLabel: string;
  whatsapp: string;
  latitude: number;
  longitude: number;
  menuUrl: string;
  photo: string;
};

export const LOCATIONS: readonly Location[] = [
  {
    id: "avignon",
    name: "Distrito Avignon",
    area: "Medellín",
    phoneLabel: "+57 300 645 5767",
    whatsapp: "573006455767",
    latitude: 6.1758638,
    longitude: -75.5673111,
    menuUrl: "https://menupp.co/limona/venue/hxJIIxGM5iDcU8jEBADc/menu/O02QBpKQTCstUHYamXvG",
    photo: "/images/fotos/brindis.webp",
  },
  {
    id: "este",
    name: "Mall del Este",
    area: "Medellín",
    phoneLabel: "+57 302 296 8523",
    whatsapp: "573022968523",
    latitude: 6.1985754,
    longitude: -75.5567906,
    menuUrl: "https://menupp.co/limona/venue/OtMT1LTMTHGFseed8Te1/menu/3d6b3f30-1b6f-4faf-bb17-08d4707d4ec2",
    photo: "/images/fotos/almuerzo-sopas.webp",
  },
];

export function getLocation(id: LocationId) {
  return LOCATIONS.find((location) => location.id === id) ?? LOCATIONS[0];
}

export const NAV_LINKS = [
  { href: "/#historia", label: "Historia" },
  { href: "/#carta", label: "Carta" },
  { href: "/#arma-tu-bowl", label: "Arma tu bowl" },
  { href: "/#market", label: "Market" },
  { href: "/#sedes", label: "Sedes" },
  { href: "/#propuesta", label: "Propuesta" },
] as const;

export function whatsappUrl(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function mapsUrl(location: Location) {
  return `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;
}

export function directionsUrl(location: Location) {
  return `https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}`;
}
