export const ALLERGENS = [
  "gluten",
  "leche",
  "huevo",
  "frutos-secos",
  "mani",
  "soya",
  "pescado",
  "sesamo",
  "apio",
] as const;

export type Allergen = (typeof ALLERGENS)[number];

export const ALLERGEN_LABELS: Record<Allergen, string> = {
  gluten: "Gluten",
  leche: "Lácteos",
  huevo: "Huevo",
  "frutos-secos": "Frutos secos",
  mani: "Maní",
  soya: "Soya",
  pescado: "Pescado",
  sesamo: "Ajonjolí",
  apio: "Apio",
};

export type Diet = "vegano" | "vegetariano" | "omnivoro";

export type Nutrients = {
  protein: number;
  carbs: number;
  sugars: number;
  fat: number;
  fiber: number;
};

export const TAG_IDS = [
  "sin-azucar-anadida",
  "sin-gluten",
  "keto",
  "vegetariano",
  "vegano",
  "sin-lacteos",
  "alto-en-proteina",
] as const;

export type TagId = (typeof TAG_IDS)[number];

export const TAGS: Record<TagId, { label: string; description: string }> = {
  "sin-azucar-anadida": {
    label: "Sin azúcar añadida",
    description: "No le agregamos azúcar, panela, miel ni jarabes. El dulzor viene de la fruta o de la stevia.",
  },
  "sin-gluten": {
    label: "Sin gluten",
    description: "Sin trigo, avena, cebada ni centeno en la receta. Revisa las trazas si eres celíaco.",
  },
  keto: {
    label: "Keto",
    description: "Muy pocos carbohidratos netos por porción y sin azúcar añadida.",
  },
  vegetariano: {
    label: "Vegetariano",
    description: "Sin carne, pollo, pescado ni colágeno.",
  },
  vegano: {
    label: "Vegano",
    description: "Sin ingredientes de origen animal: ni lácteos, ni huevo, ni miel.",
  },
  "sin-lacteos": {
    label: "Sin lácteos",
    description: "Sin leche, yogur, queso ni mantequilla.",
  },
  "alto-en-proteina": {
    label: "Alto en proteína",
    description: "20 g de proteína o más por porción.",
  },
};

export const SECTION_IDS = ["brunch-dulce", "brunch-salado", "almuerzo", "bebidas", "dulce", "market"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export type Section = {
  id: SectionId;
  label: string;
  blurb: string;
};

export const SECTIONS: readonly Section[] = [
  {
    id: "brunch-dulce",
    label: "Brunch dulce",
    blurb: "Bowls de açaí y yogur, waffles de harina de avena sin azúcares añadidos y tostadas francesas.",
  },
  {
    id: "brunch-salado",
    label: "Brunch salado",
    blurb: "Huevos de la casa, cacerolas, croissants y bagels keto elaborados con harina de almendras.",
  },
  {
    id: "almuerzo",
    label: "Almuerzo",
    blurb: "Bowls con tu proteína favorita desde las 12:00 p. m., flats, ensaladas y sopas hechas en casa.",
  },
  {
    id: "bebidas",
    label: "Bebidas",
    blurb: "Smoothies con colágeno, proteína ISO o chía, jugos verdes, lattes y sodas 0 azúcar.",
  },
  {
    id: "dulce",
    label: "Dulce bienestar",
    blurb: "Treats con harina de almendras y stevia, helados sin azúcar añadida y tortas tradicionales bien etiquetadas.",
  },
  {
    id: "market",
    label: "Market",
    blurb: "Para llevar a casa: congelados, despensa y repostería keto.",
  },
];

export type ProductOption = {
  id: string;
  label: string;
  detail?: string;
  price: number;
  nutrients?: Partial<Nutrients>;
  allergens?: Allergen[];
  traces?: Allergen[];
  diet?: Diet;
  addedSugar?: boolean;
  keto?: boolean;
  image?: string;
};

export type OptionGroup = {
  id: string;
  title: string;
  kind: "single" | "multiple";
  pricing?: "absolute";
  min?: number;
  max?: number;
  defaults?: string[];
  options: ProductOption[];
};

export type MarketInfo = {
  format: string;
  storage: "Congelado" | "Despensa" | "Repostería";
};

export type Product = {
  slug: string;
  name: string;
  section: SectionId;
  menuCategory: string;
  description: string;
  image: string;
  price: number;
  serving: string;
  nutrients: Nutrients;
  ingredients: string[];
  allergens: Allergen[];
  traces?: Allergen[];
  diet: Diet;
  noAddedSugar?: boolean;
  keto?: boolean | "auto";
  groups?: OptionGroup[];
  availability?: string;
  badge?: string;
  market?: MarketInfo;
  note: string;
};

const NONE: Nutrients = { protein: 0, carbs: 0, sugars: 0, fat: 0, fiber: 0 };

const BOWL_PROTEINS = [
  {
    id: "falafel",
    label: "Falafel de quinoa",
    detail: "120 g",
    nutrients: { protein: 10, carbs: 28, sugars: 2, fat: 12, fiber: 6 },
    diet: "vegano",
  },
  {
    id: "salmon",
    label: "Salmón",
    detail: "200 g",
    nutrients: { protein: 44, fat: 24 },
    allergens: ["pescado"],
    diet: "omnivoro",
  },
  {
    id: "pollo-mechado",
    label: "Pollo mechado",
    detail: "140 g",
    nutrients: { protein: 37, carbs: 2, fat: 8 },
    diet: "omnivoro",
  },
  {
    id: "pechuga",
    label: "Pechuga de pollo",
    detail: "200 g",
    nutrients: { protein: 60, fat: 7 },
    diet: "omnivoro",
  },
  {
    id: "carne-mechada",
    label: "Carne mechada",
    detail: "130 g",
    nutrients: { protein: 34, carbs: 2, fat: 11 },
    diet: "omnivoro",
  },
  {
    id: "solomito",
    label: "Solomito de res",
    detail: "200 g",
    nutrients: { protein: 56, fat: 16 },
    diet: "omnivoro",
  },
] as const satisfies readonly Omit<ProductOption, "price">[];

type BowlProteinId = (typeof BOWL_PROTEINS)[number]["id"];

function bowlProteins(prices: Record<BowlProteinId, number>): OptionGroup {
  return {
    id: "proteina",
    title: "Elige tu proteína",
    kind: "single",
    pricing: "absolute",
    options: BOWL_PROTEINS.map((option) => ({
      ...option,
      allergens: "allergens" in option ? [...option.allergens] : undefined,
      price: prices[option.id],
    })),
  };
}

const SMOOTHIE_BOOSTERS: ProductOption[] = [
  {
    id: "proteina-iso",
    label: "Proteína ISO",
    detail: "1 servicio",
    price: 10000,
    nutrients: { protein: 25, carbs: 1, sugars: 0.5, fat: 0.5 },
    allergens: ["leche"],
    diet: "vegetariano",
  },
  {
    id: "colageno",
    label: "Colágeno hidrolizado",
    detail: "10 g",
    price: 3500,
    nutrients: { protein: 9 },
    diet: "omnivoro",
  },
  {
    id: "chia",
    label: "Semillas de chía",
    detail: "10 g",
    price: 3000,
    nutrients: { protein: 1.7, carbs: 4.2, fat: 3.1, fiber: 3.4 },
  },
];

function boosters(...ids: string[]): OptionGroup {
  return {
    id: "adiciones",
    title: "Adiciones",
    kind: "multiple",
    options: SMOOTHIE_BOOSTERS.filter((option) => ids.includes(option.id)),
  };
}

function tortillas(almonds: number, plantain: number, ketoWithAlmonds: boolean): OptionGroup {
  return {
    id: "tortilla",
    title: "Elige tu tortilla",
    kind: "single",
    pricing: "absolute",
    options: [
      {
        id: "almendras",
        label: "Tortilla keto de almendras",
        price: almonds,
        nutrients: { protein: 10, carbs: 7, sugars: 1, fat: 24, fiber: 4 },
        allergens: ["frutos-secos", "huevo"],
        diet: "vegetariano",
        keto: ketoWithAlmonds,
      },
      {
        id: "platano",
        label: "Tortilla de plátano maduro",
        price: plantain,
        nutrients: { protein: 1.5, carbs: 38, sugars: 14, fat: 2, fiber: 2.5 },
        diet: "vegano",
        keto: false,
      },
    ],
  };
}

function boxes(small: [string, number], large: [string, number]): OptionGroup {
  return {
    id: "presentacion",
    title: "Presentación",
    kind: "single",
    pricing: "absolute",
    options: [
      { id: "pequena", label: small[0], price: small[1] },
      { id: "grande", label: large[0], price: large[1] },
    ],
  };
}

const ACAI = "/images/carta/bowl-acai-base.webp";
const YOGURT = "/images/carta/bowl-yogurt-base.webp";

export const BUILDER_SLUG = "bowl-a-tu-estilo";

export const PRODUCTS: readonly Product[] = [
  {
    slug: BUILDER_SLUG,
    name: "Bowl a tu estilo",
    section: "brunch-dulce",
    menuCategory: "Bowls açaí & yogurt",
    description:
      "Arma tu bowl con base de açaí o de yogur griego natural y elige tus súper alimentos, salsas y acompañamientos.",
    image: ACAI,
    price: 15000,
    serving: "1 bowl armado",
    nutrients: NONE,
    ingredients: [],
    allergens: [],
    diet: "vegano",
    noAddedSugar: true,
    keto: "auto",
    badge: "Arma el tuyo",
    groups: [
      {
        id: "base",
        title: "Elige tu base",
        kind: "single",
        pricing: "absolute",
        options: [
          {
            id: "acai",
            label: "Açaí",
            detail: "Base cremosa de açaí",
            price: 15000,
            nutrients: { protein: 3, carbs: 30, sugars: 13, fat: 11, fiber: 8 },
            diet: "vegano",
            image: ACAI,
          },
          {
            id: "yogur",
            label: "Yogur griego natural",
            detail: "200 g",
            price: 14000,
            nutrients: { protein: 18, carbs: 8, sugars: 7, fat: 4 },
            allergens: ["leche"],
            diet: "vegetariano",
            image: YOGURT,
          },
        ],
      },
      {
        id: "super-alimentos",
        title: "Súper alimentos",
        kind: "multiple",
        min: 1,
        max: 3,
        defaults: ["chia"],
        options: [
          {
            id: "colageno",
            label: "Colágeno hidrolizado",
            detail: "10 g",
            price: 3500,
            nutrients: { protein: 9 },
            diet: "omnivoro",
          },
          {
            id: "proteina-iso",
            label: "Proteína ISO",
            detail: "1 servicio",
            price: 10000,
            nutrients: { protein: 25, carbs: 1, sugars: 0.5, fat: 0.5 },
            allergens: ["leche"],
            diet: "vegetariano",
          },
          {
            id: "chia",
            label: "Semillas de chía",
            detail: "10 g",
            price: 3000,
            nutrients: { protein: 1.7, carbs: 4.2, fat: 3.1, fiber: 3.4 },
          },
        ],
      },
      {
        id: "salsas",
        title: "Salsas",
        kind: "multiple",
        min: 1,
        max: 4,
        defaults: ["mani"],
        options: [
          {
            id: "mani",
            label: "Mantequilla de maní",
            detail: "20 g",
            price: 5000,
            nutrients: { protein: 5, carbs: 4, sugars: 1, fat: 10, fiber: 1.6 },
            allergens: ["mani"],
          },
          {
            id: "maranon",
            label: "Mantequilla de marañón",
            detail: "20 g",
            price: 7000,
            nutrients: { protein: 3.6, carbs: 6, sugars: 1.2, fat: 8.8, fiber: 0.7 },
            allergens: ["frutos-secos"],
          },
          {
            id: "mermelada",
            label: "Mermelada de frutos rojos sin azúcar",
            detail: "20 g",
            price: 4500,
            nutrients: { carbs: 4, sugars: 2.5, fiber: 0.6 },
          },
          {
            id: "arequipe",
            label: "Arequipe sin azúcar",
            detail: "20 g",
            price: 3000,
            nutrients: { protein: 1.5, carbs: 9, sugars: 2.5, fat: 1.5 },
            allergens: ["leche"],
            diet: "vegetariano",
          },
        ],
      },
      {
        id: "acompanamientos",
        title: "Acompañamientos",
        kind: "multiple",
        min: 1,
        max: 9,
        defaults: ["fruta", "granola-keto"],
        options: [
          {
            id: "fruta",
            label: "Fruta de temporada",
            detail: "100 g",
            price: 7000,
            nutrients: { protein: 0.8, carbs: 14, sugars: 10, fiber: 2 },
          },
          {
            id: "granola-avena",
            label: "Granola a base de avena",
            detail: "30 g",
            price: 5500,
            nutrients: { protein: 3, carbs: 19, sugars: 6, fat: 6, fiber: 2.5 },
            allergens: ["gluten"],
            diet: "vegetariano",
            addedSugar: true,
            keto: false,
          },
          {
            id: "granola-keto",
            label: "Granola keto",
            detail: "30 g",
            price: 7000,
            nutrients: { protein: 5, carbs: 5, sugars: 1, fat: 15, fiber: 3 },
            allergens: ["frutos-secos"],
            diet: "vegetariano",
          },
          {
            id: "nibs",
            label: "Nibs de cacao",
            detail: "10 g",
            price: 3500,
            nutrients: { protein: 1.4, carbs: 3.4, fat: 4.6, fiber: 2.8 },
          },
          {
            id: "almendras",
            label: "Almendras laminadas",
            detail: "15 g",
            price: 4000,
            nutrients: { protein: 3.2, carbs: 3.2, sugars: 0.7, fat: 7.5, fiber: 1.9 },
            allergens: ["frutos-secos"],
          },
          {
            id: "brownie-keto",
            label: "Brownie keto",
            detail: "30 g",
            price: 9000,
            nutrients: { protein: 2.8, carbs: 3.3, sugars: 0.4, fat: 10, fiber: 1.8 },
            allergens: ["frutos-secos", "huevo", "leche"],
            diet: "vegetariano",
          },
          {
            id: "torta-banano",
            label: "Torta de banano",
            detail: "30 g",
            price: 7000,
            nutrients: { protein: 2.5, carbs: 6, sugars: 3, fat: 6.5, fiber: 1.2 },
            allergens: ["frutos-secos", "huevo", "leche"],
            diet: "vegetariano",
          },
          {
            id: "galleta-keto",
            label: "Galleta keto",
            detail: "35 g",
            price: 10000,
            nutrients: { protein: 3.5, carbs: 4, sugars: 0.5, fat: 11, fiber: 1.5 },
            allergens: ["frutos-secos", "huevo", "leche"],
            diet: "vegetariano",
          },
          {
            id: "blondie",
            label: "Blondie sano",
            detail: "30 g",
            price: 9000,
            nutrients: { protein: 3, carbs: 4, sugars: 0.8, fat: 10.5, fiber: 1.5 },
            allergens: ["frutos-secos", "huevo", "leche"],
            diet: "vegetariano",
          },
        ],
      },
    ],
    note: "Tú decides el balance: el yogur griego y la proteína ISO suben la proteína, las mantequillas y la granola keto aportan grasas que dan saciedad, y la fruta suma fibra y dulzor natural.",
  },
  {
    slug: "bowl-la-mona-limona",
    name: "Bowl La Mona Limona",
    section: "brunch-dulce",
    menuCategory: "Antojos selváticos",
    description:
      "Base de açaí con fresas y arándanos, bites de blondie, granola caramel banano y nibs de cacao, bañado en mantequilla de maní.",
    image: "/images/carta/bowl-la-mona-limona.webp",
    price: 32500,
    serving: "1 bowl",
    nutrients: { protein: 15, carbs: 68, sugars: 26, fat: 39, fiber: 15 },
    ingredients: [
      "Açaí",
      "Fresas",
      "Arándanos",
      "Bites de blondie de harina de almendras",
      "Granola caramel banano (avena)",
      "Nibs de cacao",
      "Mantequilla de maní",
    ],
    allergens: ["gluten", "leche", "huevo", "frutos-secos", "mani"],
    diet: "vegetariano",
    note: "Un bowl para disfrutar sin afán: el açaí y los frutos rojos aportan fibra y antioxidantes, y la mantequilla de maní suma grasas que dan saciedad. El toque dulce viene de la granola caramel banano.",
  },
  {
    slug: "bowl-jungle-acai",
    name: "Bowl Jungle Açai",
    section: "brunch-dulce",
    menuCategory: "Antojos selváticos",
    description:
      "Base de açaí acompañada de kiwi, banano, arándanos, granola keto, mantequilla de marañón y bites de brownie keto.",
    image: "/images/carta/bowl-jungle-acai.webp",
    price: 38500,
    serving: "1 bowl",
    nutrients: { protein: 15, carbs: 63, sugars: 25, fat: 42, fiber: 16 },
    ingredients: [
      "Açaí",
      "Kiwi",
      "Banano",
      "Arándanos",
      "Granola keto",
      "Mantequilla de marañón",
      "Bites de brownie keto (harina de almendras, cacao y stevia)",
    ],
    allergens: ["leche", "huevo", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    note: "Todo el dulzor viene de la fruta: la granola y el brownie son keto y se endulzan con stevia. Los azúcares que ves en la tabla son los naturales del banano, el kiwi y los arándanos.",
  },
  {
    slug: "bowl-mona-griega",
    name: "Bowl Mona Griega",
    section: "brunch-dulce",
    menuCategory: "Antojos selváticos",
    description:
      "Base de yogur griego mezclado con colágeno, con arándanos, fresas, banano, granola caramel banano y miel de abejas.",
    image: "/images/carta/bowl-mona-griega.webp",
    price: 28000,
    serving: "1 bowl",
    nutrients: { protein: 35, carbs: 64, sugars: 40, fat: 11, fiber: 6 },
    ingredients: [
      "Yogur griego",
      "Colágeno hidrolizado",
      "Arándanos",
      "Fresas",
      "Banano",
      "Granola caramel banano (avena)",
      "Miel de abejas",
    ],
    allergens: ["gluten", "leche"],
    diet: "omnivoro",
    note: "De los bowls con más proteína de la carta, gracias al yogur griego y al colágeno. Lleva miel, así que no lo marcamos como «sin azúcar añadida»: lo contamos tal cual para que elijas con información.",
  },
  {
    slug: "waffles-dulces",
    name: "Waffles Dulces",
    section: "brunch-dulce",
    menuCategory: "Waffles conscientes",
    description:
      "Waffles de harina de avena sin azúcares añadidos, acompañados de fresa, banano, arándanos y nibs de cacao.",
    image: "/images/carta/waffles-dulces.webp",
    price: 30500,
    serving: "1 plato",
    nutrients: { protein: 16, carbs: 62, sugars: 14, fat: 13, fiber: 11 },
    ingredients: ["Waffles de harina de avena", "Fresas", "Banano", "Arándanos", "Nibs de cacao"],
    allergens: ["gluten", "huevo", "leche"],
    diet: "vegetariano",
    noAddedSugar: true,
    groups: [
      {
        id: "sabor",
        title: "Sabor del waffle",
        kind: "single",
        options: [
          { id: "manzana", label: "Manzana", price: 0, nutrients: { carbs: 2, sugars: 2, fiber: 0.4 } },
          { id: "ahuyama", label: "Ahuyama", price: 0 },
          {
            id: "banano-chocolate",
            label: "Banano y chocolate",
            price: 0,
            nutrients: { carbs: 3, sugars: 2.5, fat: 1.5 },
          },
        ],
      },
      {
        id: "salsa",
        title: "Elige tu salsa",
        kind: "single",
        options: [
          {
            id: "arequipe",
            label: "Arequipe sin azúcar",
            price: 0,
            nutrients: { protein: 1.5, carbs: 9, sugars: 2.5, fat: 1.5 },
          },
          { id: "frutos-rojos", label: "Frutos rojos", price: 0, nutrients: { carbs: 5, sugars: 3, fiber: 1 } },
          { id: "caramelo-keto", label: "Caramelo salado keto", price: 0, nutrients: { carbs: 1, fat: 6 } },
          {
            id: "mani",
            label: "Mantequilla de maní",
            price: 0,
            nutrients: { protein: 5, carbs: 4, sugars: 1, fat: 10, fiber: 1.6 },
            allergens: ["mani"],
          },
        ],
      },
    ],
    note: "Los waffles son de harina de avena y no llevan azúcares añadidos: el dulzor viene de la fruta y de la salsa que elijas. La avena aporta fibra soluble y hace que este desayuno sea más saciante.",
  },
  {
    slug: "tostadas-francesas-sweet-limona",
    name: "Tostadas Francesas Sweet Limona",
    section: "brunch-dulce",
    menuCategory: "Tostadas francesas",
    description:
      "Con cubierta de mantequilla de maní, servidas con fruta, nibs de cacao y miel maple. Elige el pan: multicereal de zanahoria o keto.",
    image: "/images/carta/tostadas-francesas-sweet-limona.webp",
    price: 31500,
    serving: "1 plato",
    nutrients: { protein: 15.5, carbs: 40, sugars: 20, fat: 23.5, fiber: 7.2 },
    ingredients: ["Huevo y leche", "Mantequilla de maní", "Fruta fresca", "Nibs de cacao", "Miel maple"],
    allergens: ["huevo", "leche", "mani"],
    diet: "vegetariano",
    groups: [
      {
        id: "pan",
        title: "Elige el pan",
        kind: "single",
        pricing: "absolute",
        options: [
          {
            id: "multicereal",
            label: "Pan multicereal de zanahoria",
            price: 31500,
            nutrients: { protein: 8, carbs: 38, sugars: 4, fat: 3, fiber: 5 },
            allergens: ["gluten"],
          },
          {
            id: "keto",
            label: "Pan keto",
            price: 35500,
            nutrients: { protein: 10, carbs: 6, sugars: 1, fat: 22, fiber: 4 },
            allergens: ["frutos-secos"],
          },
        ],
      },
    ],
    note: "Elige el pan y mira cómo cambia la tabla: el multicereal de zanahoria aporta carbohidratos y fibra de cereal; el keto, de harina de almendras, cambia esos carbohidratos por grasas de los frutos secos.",
  },
  {
    slug: "chocolo-benedictinos",
    name: "Chócolo Benedictinos",
    section: "brunch-salado",
    menuCategory: "We love brunch",
    description:
      "2 waffles de chócolo envueltos en tocineta, huevos pochados con stracciatella, aguacate, tomate cherry, pesto fresco y ensalada de verdes.",
    image: "/images/carta/chocolo-benedictinos.webp",
    price: 39500,
    serving: "1 plato",
    nutrients: { protein: 38, carbs: 45, sugars: 8, fat: 56, fiber: 8 },
    ingredients: [
      "Waffles de chócolo y harina de avena",
      "Tocineta",
      "Huevos pochados",
      "Stracciatella",
      "Aguacate",
      "Tomate cherry",
      "Pesto fresco",
      "Verdes frescos",
    ],
    allergens: ["gluten", "leche", "huevo", "frutos-secos"],
    diet: "omnivoro",
    note: "Un brunch completo y contundente: proteína del huevo y la tocineta, grasas del aguacate y la stracciatella y carbohidratos del chócolo. Ideal para compartir o para un domingo sin prisa.",
  },
  {
    slug: "sweet-mood",
    name: "Sweet Mood",
    section: "brunch-salado",
    menuCategory: "We love brunch",
    description:
      "Huevos pochados sobre 2 waffles de yuca, bañados en salsa holandesa, con cebolla caramelizada y mézclum.",
    image: "/images/carta/sweet-mood.webp",
    price: 39500,
    serving: "1 plato",
    nutrients: { protein: 23.5, carbs: 45, sugars: 5.5, fat: 35, fiber: 2.6 },
    ingredients: [
      "Waffles de yuca y harina de avena",
      "Huevos pochados",
      "Salsa holandesa",
      "Cebolla caramelizada",
      "Mézclum",
    ],
    allergens: ["gluten", "huevo", "leche"],
    diet: "vegetariano",
    groups: [
      {
        id: "acompanante",
        title: "Elige tu acompañante",
        kind: "single",
        pricing: "absolute",
        options: [
          {
            id: "tocineta",
            label: "Tocineta",
            price: 39500,
            nutrients: { protein: 11, fat: 12 },
            diet: "omnivoro",
          },
          {
            id: "pavo",
            label: "Pechuga de pavo",
            price: 36500,
            nutrients: { protein: 10, carbs: 1, fat: 1 },
            diet: "omnivoro",
          },
          {
            id: "aguacate",
            label: "Aguacate",
            price: 32000,
            nutrients: { protein: 1.4, carbs: 6, fat: 10.5, fiber: 4.7 },
          },
        ],
      },
    ],
    note: "Con aguacate es vegetariano y suma grasas insaturadas y fibra; con tocineta o pavo gana proteína. La salsa holandesa lleva mantequilla y yema: es el toque indulgente del plato.",
  },
  {
    slug: "the-avo-mood",
    name: "The Avo Mood",
    section: "brunch-salado",
    menuCategory: "We love brunch",
    description:
      "Tostada de guacamole rústico, tomate san marzano asado y huevo en cacerola, decorada con feta y hummus hecho en casa.",
    image: "/images/carta/the-avo-mood.webp",
    price: 31000,
    serving: "1 plato",
    nutrients: { protein: 18, carbs: 46, sugars: 4, fat: 26, fiber: 10 },
    ingredients: [
      "Pan de masa madre",
      "Guacamole rústico",
      "Tomate san marzano asado",
      "Huevo en cacerola",
      "Queso feta",
      "Hummus de la casa",
    ],
    allergens: ["gluten", "leche", "huevo", "sesamo"],
    diet: "vegetariano",
    note: "Aguacate, garbanzo y huevo en una sola tostada: grasas buenas, fibra y proteína en equilibrio. El hummus lleva tahini, que es pasta de ajonjolí.",
  },
  {
    slug: "cacerola-turca",
    name: "Cacerola Turca",
    section: "brunch-salado",
    menuCategory: "Home made al estilo Limona",
    description:
      "Huevo frito en mantequilla con paprika y salsa de yogur con ajo y limón. Con tomates asados, aguacate en tajadas, pita tostada, lentejas y cilantro.",
    image: "/images/carta/cacerola-turca.webp",
    price: 32500,
    serving: "1 cacerola",
    nutrients: { protein: 26, carbs: 50, sugars: 7, fat: 30, fiber: 9 },
    ingredients: [
      "Huevos fritos en mantequilla con paprika",
      "Salsa de yogur con ajo y limón",
      "Tomates asados",
      "Aguacate",
      "Pan pita tostado",
      "Lentejas crocantes",
      "Cilantro",
    ],
    allergens: ["gluten", "leche", "huevo"],
    diet: "vegetariano",
    note: "La salsa de yogur aporta proteína y frescura, y las lentejas suman fibra y algo más de proteína vegetal. Si buscas una versión sin gluten, pídela sin pita.",
  },
  {
    slug: "cacerola-keto",
    name: "Cacerola Keto",
    section: "brunch-salado",
    menuCategory: "Huevos de la casa",
    description: "3 huevos en cacerola con tocineta, queso parmesano y aguacate.",
    image: "/images/carta/cacerola-keto.webp",
    price: 19900,
    serving: "1 cacerola",
    nutrients: { protein: 37, carbs: 6, sugars: 1, fat: 42, fiber: 5 },
    ingredients: ["3 huevos", "Tocineta", "Queso parmesano", "Aguacate"],
    allergens: ["huevo", "leche"],
    diet: "omnivoro",
    noAddedSugar: true,
    keto: true,
    note: "Muchísima proteína y casi nada de carbohidratos: por eso es keto. Si no sigues ese estilo, acompáñala con una tostada o fruta para sumar energía.",
  },
  {
    slug: "bagel-de-la-huerta",
    name: "Bagel De la Huerta",
    section: "brunch-salado",
    menuCategory: "Bagel-licious",
    description:
      "Bagel keto de harina de almendras con queso mozzarella, huevo en cacerola, aguacate, tomate asado y un toque de alioli vegano.",
    image: "/images/carta/bagel-de-la-huerta.webp",
    price: 25500,
    serving: "1 bagel relleno",
    nutrients: { protein: 27, carbs: 16, sugars: 3, fat: 57, fiber: 8 },
    ingredients: [
      "Bagel keto de harina de almendras con nueces y semillas",
      "Queso mozzarella",
      "Huevo en cacerola",
      "Aguacate",
      "Tomate asado",
      "Alioli vegano",
    ],
    allergens: ["leche", "huevo", "frutos-secos"],
    traces: ["sesamo"],
    diet: "vegetariano",
    noAddedSugar: true,
    keto: true,
    note: "Al ser de harina de almendras, el bagel casi no tiene carbohidratos y sí muchas grasas de frutos secos. Es muy saciante: un desayuno que te acompaña hasta el almuerzo.",
  },
  {
    slug: "croissant-huevo-tocineta-maicitos",
    name: "Croissant de Huevo, Tocineta y Maicitos",
    section: "brunch-salado",
    menuCategory: "Bonjour croissant",
    description: "Croissant de mantequilla relleno de huevo, tocineta y maicitos.",
    image: "/images/carta/croissant-huevo-tocineta-maicitos.webp",
    price: 28500,
    serving: "1 croissant",
    nutrients: { protein: 26.6, carbs: 38, sugars: 5.5, fat: 37.5, fiber: 2.5 },
    ingredients: ["Croissant de mantequilla", "Huevos revueltos", "Tocineta", "Maicitos"],
    allergens: ["gluten", "leche", "huevo"],
    diet: "omnivoro",
    note: "Un clásico de hojaldre y mantequilla. Es de los antojos de la carta y no pretende ser otra cosa: la ficha te muestra su aporte real para que lo disfrutes sabiendo.",
  },
  {
    slug: "bowl-mediterraneo",
    name: "Bowl Mediterráneo",
    section: "almuerzo",
    menuCategory: "Bowls",
    description:
      "Hummus de garbanzo, tomates frescos, calabaza rostizada, aguacate, mix de verdes, lentejas crocantes y queso feta, con pan pita de masa madre y salsa tahine.",
    image: "/images/carta/bowl-mediterraneo.webp",
    price: 34000,
    serving: "1 bowl",
    nutrients: { protein: 19.5, carbs: 59.4, sugars: 6.5, fat: 29.4, fiber: 14 },
    ingredients: [
      "Hummus de garbanzo",
      "Tomates frescos",
      "Calabaza rostizada",
      "Aguacate",
      "Mix de verdes",
      "Lentejas crocantes",
      "Queso feta",
      "Pan pita de masa madre",
      "Salsa tahine",
    ],
    allergens: ["gluten", "leche", "sesamo"],
    diet: "vegetariano",
    availability: "Desde las 12:00 p. m.",
    groups: [
      bowlProteins({
        falafel: 34000,
        salmon: 65500,
        "pollo-mechado": 39500,
        pechuga: 47000,
        "carne-mechada": 44000,
        solomito: 69900,
      }),
    ],
    note: "Mucha fibra del garbanzo, las lentejas y las verduras, y grasas buenas del aguacate y el tahine. Elige la proteína según tu día: el falafel lo mantiene vegetariano y la pechuga o el solomito suman más proteína.",
  },
  {
    slug: "bowl-limona",
    name: "Bowl Limona",
    section: "almuerzo",
    menuCategory: "Bowls",
    description:
      "Arroz de coliflor con quinoa crocante, zanahoria encurtida, calabaza rostizada, queso feta, tomate san marzano asado y mix de verdes, con vinagreta de mandarina.",
    image: "/images/carta/bowl-limona.webp",
    price: 34000,
    serving: "1 bowl",
    nutrients: { protein: 10.2, carbs: 40.5, sugars: 13.5, fat: 21.3, fiber: 8.3 },
    ingredients: [
      "Arroz de coliflor",
      "Quinoa crocante",
      "Zanahoria encurtida",
      "Calabaza rostizada",
      "Queso feta",
      "Tomate san marzano asado",
      "Mix de verdes",
      "Vinagreta de mandarina",
    ],
    allergens: ["leche"],
    diet: "vegetariano",
    availability: "Desde las 12:00 p. m.",
    groups: [
      bowlProteins({
        falafel: 34000,
        salmon: 62500,
        "pollo-mechado": 38000,
        pechuga: 45500,
        "carne-mechada": 44000,
        solomito: 68900,
      }),
    ],
    note: "El arroz de coliflor lo hace ligero en carbohidratos y sin gluten, y la quinoa le da textura y proteína vegetal. Con salmón suma omega 3.",
  },
  {
    slug: "bowl-asiatico",
    name: "Bowl Asiático",
    section: "almuerzo",
    menuCategory: "Bowls",
    description:
      "Mix de arroz y cereales con garbanzos, leche de coco y curry, tomates frescos, zanahoria encurtida, aguacate y mango verde, con vinagreta de cilantro.",
    image: "/images/carta/bowl-asiatico.webp",
    price: 34000,
    serving: "1 bowl",
    nutrients: { protein: 11.3, carbs: 74.6, sugars: 10.3, fat: 24.5, fiber: 13.3 },
    ingredients: [
      "Mix de arroz y cereales",
      "Garbanzos en leche de coco y curry",
      "Tomates frescos",
      "Zanahoria encurtida",
      "Aguacate",
      "Mango verde",
      "Vinagreta de cilantro",
    ],
    allergens: [],
    traces: ["gluten"],
    diet: "vegano",
    availability: "Desde las 12:00 p. m.",
    groups: [
      bowlProteins({
        falafel: 34000,
        salmon: 62500,
        "pollo-mechado": 38000,
        pechuga: 45500,
        "carne-mechada": 44000,
        solomito: 68900,
      }),
    ],
    note: "La base es 100 % vegetal: con falafel, el bowl completo es vegano. El mix de cereales puede tener trazas de gluten; si eres celíaco, cuéntanos antes de pedir.",
  },
  {
    slug: "ensalada-cesar",
    name: "Ensalada César",
    section: "almuerzo",
    menuCategory: "Salads",
    description:
      "Cogollos frescos con tomate san marzano asado, tomates cherry, aguacate, miga de pan crocante y nuestra vinagreta al estilo césar.",
    image: "/images/carta/ensalada-cesar.webp",
    price: 36500,
    serving: "1 ensalada",
    nutrients: { protein: 6.4, carbs: 28.5, sugars: 4.5, fat: 25.5, fiber: 8.1 },
    ingredients: [
      "Cogollos de lechuga",
      "Tomate san marzano asado",
      "Tomates cherry",
      "Aguacate",
      "Miga de pan crocante",
      "Vinagreta al estilo césar",
    ],
    allergens: ["gluten", "leche", "huevo"],
    diet: "vegetariano",
    groups: [
      {
        id: "proteina",
        title: "Elige tu proteína",
        kind: "single",
        pricing: "absolute",
        options: [
          {
            id: "pechuga",
            label: "Pechuga de pollo",
            detail: "150 g",
            price: 36500,
            nutrients: { protein: 39, fat: 5 },
            diet: "omnivoro",
          },
          {
            id: "falafel",
            label: "Falafel de quinoa",
            detail: "120 g",
            price: 32500,
            nutrients: { protein: 10, carbs: 28, sugars: 2, fat: 12, fiber: 6 },
          },
          {
            id: "salmon",
            label: "Salmón glaseado",
            detail: "160 g",
            price: 60500,
            nutrients: { protein: 36, carbs: 6, sugars: 5, fat: 20 },
            allergens: ["pescado"],
            diet: "omnivoro",
            addedSugar: true,
          },
        ],
      },
    ],
    note: "Con pechuga es una ensalada alta en proteína y muy completa. La vinagreta estilo césar lleva huevo y queso, y la miga de pan aporta el crocante (y el gluten).",
  },
  {
    slug: "flats-de-pollo",
    name: "Flats de Pollo",
    section: "almuerzo",
    menuCategory: "Limona flats",
    description:
      "Tortillas rellenas de pollo mechado suave en salsa de yogur, guacamole, mézclum, tomates cherry y queso feta.",
    image: "/images/carta/flats-de-pollo.webp",
    price: 37000,
    serving: "1 plato",
    nutrients: { protein: 38.6, carbs: 11.5, sugars: 4, fat: 21.3, fiber: 5.2 },
    ingredients: ["Pollo mechado en salsa de yogur", "Guacamole", "Mézclum", "Tomates cherry", "Queso feta"],
    allergens: ["leche"],
    diet: "omnivoro",
    noAddedSugar: true,
    badge: "Nuevo favorito",
    groups: [tortillas(37000, 35000, true)],
    note: "La tortilla cambia el plato: la de almendras lo vuelve keto y la de plátano maduro aporta carbohidratos con dulzor natural. Ambas son sin gluten.",
  },
  {
    slug: "flats-de-salmon",
    name: "Flats de Salmón",
    section: "almuerzo",
    menuCategory: "Limona flats",
    description:
      "Tortillas rellenas de salmón en salsa de mandarina, sour cream, pico de gallo con maíz, aguacate y quinoa crocante, con ensalada.",
    image: "/images/carta/flats-de-salmon.webp",
    price: 57000,
    serving: "1 plato",
    nutrients: { protein: 28.4, carbs: 27.6, sugars: 7, fat: 29.5, fiber: 5.5 },
    ingredients: [
      "Salmón en salsa de mandarina",
      "Sour cream",
      "Pico de gallo con maíz",
      "Aguacate",
      "Quinoa crocante",
      "Ensalada",
    ],
    allergens: ["pescado", "leche"],
    diet: "omnivoro",
    badge: "Nuevo favorito",
    groups: [tortillas(57000, 55000, false)],
    note: "El salmón aporta omega 3 y proteína de alta calidad. Con la tortilla de almendras suma más grasas saludables; con la de plátano, más carbohidratos para un almuerzo con energía.",
  },
  {
    slug: "sopa-zanahoria-coco",
    name: "Sopa de Zanahoria y Leche de Coco",
    section: "almuerzo",
    menuCategory: "Sopas",
    description: "Crema de zanahoria con leche de coco, elaborada en casa con ingredientes frescos y naturales.",
    image: "/images/carta/sopa-zanahoria-coco.webp",
    price: 14500,
    serving: "1 taza",
    nutrients: { protein: 2.4, carbs: 19, sugars: 8.5, fat: 16, fiber: 4 },
    ingredients: ["Zanahoria", "Leche de coco", "Cebolla", "Ajo", "Jengibre", "Especias"],
    allergens: [],
    diet: "vegano",
    noAddedSugar: true,
    note: "Vegana, sin gluten y sin lácteos: la cremosidad viene de la leche de coco. Es ligera, así que funciona como entrada o junto a un bowl.",
  },
  {
    slug: "homemade-hummus",
    name: "Homemade Hummus",
    section: "almuerzo",
    menuCategory: "Entradas y sopas",
    description:
      "Hummus hecho en casa con aceite de oliva especiado, tomate san marzano asado, lentejas crocantes y pan pita caliente.",
    image: "/images/carta/homemade-hummus.webp",
    price: 19500,
    serving: "1 entrada para compartir",
    nutrients: { protein: 22.4, carbs: 81.5, sugars: 4, fat: 28, fiber: 14.5 },
    ingredients: [
      "Hummus de garbanzo y tahini",
      "Aceite de oliva especiado",
      "Tomate san marzano asado",
      "Lentejas crocantes",
      "Pan pita",
    ],
    allergens: ["gluten", "sesamo"],
    diet: "vegano",
    groups: [
      {
        id: "adicion",
        title: "Adición",
        kind: "single",
        options: [
          { id: "ninguna", label: "Sin adición", price: 0 },
          {
            id: "pollo",
            label: "Pollo",
            price: 13000,
            nutrients: { protein: 30, fat: 5 },
            diet: "omnivoro",
          },
          {
            id: "carne-mechada",
            label: "Carne mechada",
            price: 14000,
            nutrients: { protein: 30, carbs: 2, fat: 10 },
            diet: "omnivoro",
          },
        ],
      },
    ],
    note: "Una entrada para compartir, rica en fibra y proteína vegetal del garbanzo y las lentejas. Si la quieres como plato principal, súmale pollo o carne mechada.",
  },
  {
    slug: "after-workout",
    name: "After Workout",
    section: "bebidas",
    menuCategory: "Juices & smoothies",
    description: "Açaí, leche de coco, banano y mantequilla de maní. Te recomendamos agregarle proteína ISO.",
    image: "/images/carta/after-workout.webp",
    price: 18500,
    serving: "1 vaso",
    nutrients: { protein: 7.6, carbs: 39, sugars: 18, fat: 20, fiber: 6.8 },
    ingredients: ["Açaí", "Leche de coco", "Banano", "Mantequilla de maní"],
    allergens: ["mani"],
    diet: "vegano",
    noAddedSugar: true,
    groups: [boosters("proteina-iso", "colageno", "chia")],
    note: "Después de entrenar, los carbohidratos del banano y el açaí ayudan a reponer energía. Con proteína ISO suma 25 g de proteína: es la combinación que recomienda la casa.",
  },
  {
    slug: "green-tonic",
    name: "Green Tonic",
    section: "bebidas",
    menuCategory: "Juices & smoothies",
    description: "Jugo verde de piña, apio, limón y espinaca.",
    image: "/images/carta/green-tonic.webp",
    price: 18500,
    serving: "1 vaso",
    nutrients: { protein: 2.1, carbs: 24.3, sugars: 16, fat: 0.3, fiber: 3.7 },
    ingredients: ["Piña", "Apio", "Limón", "Espinaca"],
    allergens: ["apio"],
    diet: "vegano",
    noAddedSugar: true,
    groups: [boosters("proteina-iso", "colageno", "chia")],
    note: "Fresco y ligero: la piña le da el dulzor natural y la espinaca aporta folatos. Como casi no tiene proteína, combínalo con un plato o agrégale colágeno o proteína ISO.",
  },
  {
    slug: "skin-glow",
    name: "Skin Glow",
    section: "bebidas",
    menuCategory: "Juices & smoothies",
    description: "Fresa, arándanos, banano, té rosado y colágeno.",
    image: "/images/carta/skin-glow.webp",
    price: 22000,
    serving: "1 vaso",
    nutrients: { protein: 10.8, carbs: 31, sugars: 19, fat: 0.5, fiber: 4.8 },
    ingredients: ["Fresa", "Arándanos", "Banano", "Té rosado", "Colágeno hidrolizado"],
    allergens: [],
    diet: "omnivoro",
    noAddedSugar: true,
    groups: [boosters("proteina-iso", "chia")],
    note: "Los frutos rojos aportan vitamina C y antocianinas, y el colágeno suma proteína. El colágeno es de origen animal: por eso este smoothie no aparece como vegetariano.",
  },
  {
    slug: "wake-up",
    name: "Wake Up",
    section: "bebidas",
    menuCategory: "Juices & smoothies",
    description: "Shot de café, leche de almendras, mantequilla de marañón y proteína.",
    image: "/images/carta/wake-up.webp",
    price: 25000,
    serving: "1 vaso",
    nutrients: { protein: 30, carbs: 8, sugars: 2, fat: 12.2, fiber: 0.6 },
    ingredients: ["Shot de café", "Bebida de almendras", "Mantequilla de marañón", "Proteína ISO"],
    allergens: ["leche", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    groups: [boosters("colageno", "chia")],
    note: "Café con 30 g de proteína: un desayuno líquido para los días con prisa. La proteína ISO es de suero de leche, por eso aparece el alérgeno lácteo aunque la base sea de almendras.",
  },
  {
    slug: "matcha-latte",
    name: "Matcha Latte",
    section: "bebidas",
    menuCategory: "Hot drinks",
    description: "Té verde matcha batido con leche. Pídelo en bebida de almendras o de avena por $3.800 más.",
    image: "/images/carta/matcha-latte.webp",
    price: 12500,
    serving: "1 taza",
    nutrients: { protein: 0.6, carbs: 0.8, sugars: 0, fat: 0.1, fiber: 0.8 },
    ingredients: ["Té matcha"],
    allergens: [],
    diet: "vegano",
    groups: [
      {
        id: "leche",
        title: "Elige la leche",
        kind: "single",
        options: [
          {
            id: "entera",
            label: "Leche entera",
            price: 0,
            nutrients: { protein: 8, carbs: 12, sugars: 12, fat: 8 },
            allergens: ["leche"],
            diet: "vegetariano",
          },
          {
            id: "almendras",
            label: "Bebida de almendras",
            price: 3800,
            nutrients: { protein: 1, carbs: 1, fat: 2.7, fiber: 0.5 },
            allergens: ["frutos-secos"],
          },
          {
            id: "avena",
            label: "Bebida de avena",
            price: 3800,
            nutrients: { protein: 2.5, carbs: 16, sugars: 8, fat: 3.7, fiber: 2 },
            allergens: ["gluten"],
          },
        ],
      },
    ],
    note: "El matcha aporta cafeína más suave y antioxidantes del té verde. Con bebida de almendras es vegano y muy ligero; la de avena es más cremosa y suma carbohidratos.",
  },
  {
    slug: "virgin-bellini",
    name: "Virgin Bellini",
    section: "bebidas",
    menuCategory: "Sodas saborizadas",
    description: "Refrescante soda 0 azúcar con notas dulces y cítricas sabor a durazno.",
    image: "/images/carta/virgin-bellini.webp",
    price: 18800,
    serving: "1 copa",
    nutrients: { protein: 0, carbs: 4, sugars: 0, fat: 0, fiber: 0 },
    ingredients: ["Soda 0 azúcar", "Durazno", "Cítricos"],
    allergens: [],
    diet: "vegano",
    noAddedSugar: true,
    note: "Una soda sin azúcar para brindar sin alcohol. Se endulza sin calorías, por eso casi no aporta energía.",
  },
  {
    slug: "cacerola-brownie-keto",
    name: "Cacerola de Brownie Keto",
    section: "dulce",
    menuCategory: "Cacerolas dulces",
    description: "Brownie keto recién horneado con helado de yogur sin azúcar y salsa de arequipe.",
    image: "/images/carta/cacerola-brownie-keto.webp",
    price: 26500,
    serving: "1 cacerola",
    nutrients: { protein: 12.5, carbs: 30, sugars: 7, fat: 34.5, fiber: 5 },
    ingredients: [
      "Brownie keto de harina de almendras, cacao y stevia",
      "Helado de yogur sin azúcar añadida",
      "Salsa de arequipe sin azúcar",
    ],
    allergens: ["leche", "huevo", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    note: "El brownie es keto, pero con el helado de yogur y el arequipe la cacerola completa suma más carbohidratos, así que no la marcamos como keto. Lo que sí: no tiene azúcar añadida.",
  },
  {
    slug: "copa-berry-yogurt",
    name: "Copa Berry Yogurt",
    section: "dulce",
    menuCategory: "Copas de helado",
    description:
      "Helado de yogur con frutos rojos, arándanos y fresas frescas, mermelada sin azúcar y crumble de nueces.",
    image: "/images/carta/copa-berry-yogurt.webp",
    price: 26000,
    serving: "1 copa",
    nutrients: { protein: 8, carbs: 41, sugars: 18, fat: 16, fiber: 4.1 },
    ingredients: [
      "Helado de yogur con frutos rojos",
      "Arándanos",
      "Fresas",
      "Mermelada sin azúcar",
      "Crumble de nueces",
    ],
    allergens: ["leche", "frutos-secos"],
    traces: ["gluten"],
    diet: "vegetariano",
    noAddedSugar: true,
    note: "Nuestros helados no tienen azúcar añadida: el dulzor viene de la fruta y de la mermelada con stevia. Los azúcares de la tabla son los naturales de la fruta y el yogur.",
  },
  {
    slug: "mini-waffle-ahuyama",
    name: "Mini Waffle de Ahuyama",
    section: "dulce",
    menuCategory: "Mini waffles",
    description: "Con salsa caliente de frutos rojos, helado de yogur y arándanos.",
    image: "/images/carta/mini-waffle-ahuyama.webp",
    price: 21000,
    serving: "1 porción",
    nutrients: { protein: 8.5, carbs: 43.3, sugars: 14.5, fat: 7, fiber: 4.7 },
    ingredients: [
      "Waffle de ahuyama y harina de avena",
      "Salsa caliente de frutos rojos",
      "Helado de yogur",
      "Arándanos",
    ],
    allergens: ["gluten", "leche", "huevo"],
    diet: "vegetariano",
    noAddedSugar: true,
    note: "Un postre en porción pequeña: waffle de avena y ahuyama sin azúcares añadidos, con helado de yogur. Ideal para cerrar el almuerzo con algo dulce y ligero.",
  },
  {
    slug: "cheesecake-keto",
    name: "Cheesecake Keto",
    section: "dulce",
    menuCategory: "Tortas saludables",
    description: "Cheesecake elaborado con harina de almendras y endulzado con stevia.",
    image: "/images/carta/cheesecake-keto.webp",
    price: 18500,
    serving: "1 porción",
    nutrients: { protein: 9, carbs: 7, sugars: 3, fat: 35, fiber: 1.5 },
    ingredients: ["Queso crema", "Harina de almendras", "Huevo", "Mantequilla", "Stevia"],
    allergens: ["leche", "huevo", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    keto: true,
    note: "Base de harina de almendras y queso crema endulzado con stevia: pocos carbohidratos y nada de azúcar añadida. Es rico en grasas, así que se disfruta despacio.",
  },
  {
    slug: "galleta-keto-rellena",
    name: "Galleta Keto Rellena",
    section: "dulce",
    menuCategory: "Repostería sana",
    description: "Galleta de harina de almendras endulzada con stevia, rellena de arequipe sin azúcar o de chocolate.",
    image: "/images/carta/galleta-keto-rellena.webp",
    price: 14000,
    serving: "1 galleta",
    nutrients: { protein: 6.5, carbs: 9, sugars: 1.5, fat: 22.5, fiber: 3 },
    ingredients: ["Harina de almendras", "Mantequilla", "Huevo", "Stevia"],
    allergens: ["leche", "huevo", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    keto: true,
    groups: [
      {
        id: "relleno",
        title: "Elige el relleno",
        kind: "single",
        options: [
          {
            id: "arequipe",
            label: "Arequipe sin azúcar",
            price: 0,
            nutrients: { protein: 1, carbs: 6, sugars: 1.5, fat: 1 },
          },
          {
            id: "chocolate",
            label: "Chocolate",
            price: 0,
            nutrients: { protein: 0.5, carbs: 5, sugars: 0.5, fat: 6.5, fiber: 2 },
          },
        ],
      },
    ],
    note: "Un treat de harina de almendras con stevia: pocos carbohidratos netos y nada de azúcar añadida. Su energía viene sobre todo de las grasas de la almendra.",
  },
  {
    slug: "red-velvet",
    name: "Red Velvet",
    section: "dulce",
    menuCategory: "Tortas tradicionales",
    description: "Torta tradicional red velvet con frosting de queso crema. Contiene azúcar y gluten.",
    image: "/images/carta/red-velvet.webp",
    price: 11000,
    serving: "1 porción",
    nutrients: { protein: 4, carbs: 50, sugars: 34, fat: 18, fiber: 0.5 },
    ingredients: ["Harina de trigo", "Azúcar", "Cacao", "Huevo", "Queso crema", "Mantequilla"],
    allergens: ["gluten", "leche", "huevo"],
    diet: "vegetariano",
    note: "Una torta tradicional, hecha para celebrar: lleva azúcar y harina de trigo, y así lo decimos. Comer bien también es darse gusto con información.",
  },
  {
    slug: "bagels-keto",
    name: "Bagels Keto",
    section: "market",
    menuCategory: "Limona Market",
    description: "Bagels keto elaborados con harina de almendras, en sabor mozzarella o nueces y semillas.",
    image: "/images/carta/bagels-keto.webp",
    price: 49900,
    serving: "Por bagel (90 g aprox.)",
    nutrients: { protein: 14, carbs: 9, sugars: 1, fat: 30, fiber: 5 },
    ingredients: ["Harina de almendras", "Queso mozzarella", "Huevo", "Polvo de hornear"],
    allergens: ["leche", "huevo", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    keto: true,
    market: { format: "Caja x 6 unidades", storage: "Congelado" },
    groups: [
      {
        id: "sabor",
        title: "Sabor",
        kind: "single",
        options: [
          { id: "mozzarella", label: "Mozzarella", price: 0 },
          {
            id: "nueces-semillas",
            label: "Nueces y semillas",
            price: 0,
            nutrients: { protein: 1, carbs: 1, fat: 3, fiber: 1 },
            allergens: ["sesamo"],
          },
        ],
      },
    ],
    note: "Los mismos bagels de nuestro brunch, para tu congelador. Al ser de harina de almendras son keto y sin gluten, con más proteína y grasas que un bagel tradicional.",
  },
  {
    slug: "waffles-conscientes",
    name: "Waffles Conscientes",
    section: "market",
    menuCategory: "Limona Market",
    description:
      "Waffles de harina de avena sin azúcares añadidos, en sabores yuca y queso, manzana, ahuyama, chócolo y banano chocolate.",
    image: "/images/carta/waffles-conscientes.webp",
    price: 28800,
    serving: "Por waffle (45 g aprox.)",
    nutrients: { protein: 3.5, carbs: 17, sugars: 2, fat: 3, fiber: 2.2 },
    ingredients: ["Harina de avena", "Huevo", "Polvo de hornear", "Ingrediente del sabor elegido"],
    allergens: ["gluten", "huevo"],
    diet: "vegetariano",
    noAddedSugar: true,
    market: { format: "Caja x 6 unidades", storage: "Congelado" },
    groups: [
      {
        id: "sabor",
        title: "Sabor",
        kind: "single",
        options: [
          {
            id: "yuca-queso",
            label: "Yuca y queso",
            price: 0,
            nutrients: { protein: 0.5, fat: 1.5 },
            allergens: ["leche"],
          },
          { id: "manzana", label: "Manzana", price: 0, nutrients: { carbs: 1, sugars: 1 } },
          { id: "ahuyama", label: "Ahuyama", price: 0 },
          { id: "chocolo", label: "Chócolo", price: 0, nutrients: { protein: 0.5, carbs: 1, fat: 0.5 } },
          {
            id: "banano-chocolate",
            label: "Banano y chocolate",
            price: 0,
            nutrients: { carbs: 2, sugars: 1.5, fat: 0.5 },
          },
        ],
      },
    ],
    note: "Caliéntalos en tostadora o sartén y acompáñalos con fruta, yogur o huevo. El de yuca y queso es la opción salada; los demás, la dulce, siempre sin azúcares añadidos.",
  },
  {
    slug: "tortillas-harina-almendras",
    name: "Tortillas de Harina de Almendras",
    section: "market",
    menuCategory: "Limona Market",
    description: "Tortillas keto de harina de almendras para tus wraps, tacos y flats en casa.",
    image: "/images/carta/tortillas-harina-almendras.webp",
    price: 34500,
    serving: "Por tortilla (40 g aprox.)",
    nutrients: { protein: 5, carbs: 3.5, sugars: 0.5, fat: 12, fiber: 2 },
    ingredients: ["Harina de almendras", "Huevo", "Sal"],
    allergens: ["huevo", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    keto: true,
    market: { format: "Bolsa x 6 unidades", storage: "Congelado" },
    note: "Son las tortillas de nuestros flats. Caliéntalas en sartén y rellénalas con proteína y vegetales para un almuerzo keto en casa.",
  },
  {
    slug: "rollitos-canela-keto",
    name: "Rollitos de Canela Keto",
    section: "market",
    menuCategory: "Limona Market",
    description: "Rollitos de canela keto, congelados y listos para hornear en casa.",
    image: "/images/carta/rollitos-canela-keto.webp",
    price: 35500,
    serving: "Por rollito (55 g aprox.)",
    nutrients: { protein: 6, carbs: 6, sugars: 1, fat: 18, fiber: 2.5 },
    ingredients: ["Harina de almendras", "Queso crema", "Mantequilla", "Huevo", "Canela", "Stevia"],
    allergens: ["leche", "huevo", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    keto: true,
    market: { format: "Bolsa x 6 unidades", storage: "Congelado" },
    note: "Llévalos congelados y hornéalos cuando se te antoje. Canela y stevia en lugar de azúcar: un antojo dulce con pocos carbohidratos.",
  },
  {
    slug: "mantequilla-de-mani",
    name: "Mantequilla de Maní",
    section: "market",
    menuCategory: "Limona Market",
    description: "La mantequilla de maní de la casa, la misma de nuestros bowls y smoothies.",
    image: "/images/carta/mantequilla-de-mani.webp",
    price: 23000,
    serving: "Por 2 cucharadas (32 g)",
    nutrients: { protein: 8, carbs: 6.5, sugars: 1.5, fat: 16, fiber: 2.5 },
    ingredients: ["Maní tostado"],
    allergens: ["mani"],
    diet: "vegano",
    market: { format: "Frasco x 300 g", storage: "Despensa" },
    note: "Grasas insaturadas, proteína vegetal y mucha saciedad en dos cucharadas. Úsala en tostadas, bowls o con fruta.",
  },
  {
    slug: "mantequilla-de-maranon",
    name: "Mantequilla de Marañón",
    section: "market",
    menuCategory: "Limona Market",
    description: "Mantequilla de marañón cremosa, la del Bowl Jungle Açai y el smoothie Wake Up.",
    image: "/images/carta/mantequilla-de-maranon.webp",
    price: 46500,
    serving: "Por 2 cucharadas (32 g)",
    nutrients: { protein: 5.6, carbs: 9.6, sugars: 1.9, fat: 14, fiber: 1 },
    ingredients: ["Marañón tostado"],
    allergens: ["frutos-secos"],
    diet: "vegano",
    market: { format: "Frasco x 300 g", storage: "Despensa" },
    note: "Más suave y dulce que la de maní. Aporta grasas monoinsaturadas y magnesio, y es ideal para salsas, smoothies o para untar.",
  },
  {
    slug: "granola-keto",
    name: "Granola Keto",
    section: "market",
    menuCategory: "Limona Market",
    description: "Granola sin avena ni azúcar añadida, a base de frutos secos y semillas.",
    image: "/images/carta/granola-keto.webp",
    price: 52800,
    serving: "Por porción (30 g)",
    nutrients: { protein: 5, carbs: 5, sugars: 1, fat: 15, fiber: 3 },
    ingredients: ["Almendras", "Nueces", "Semillas", "Coco", "Stevia"],
    allergens: ["frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    keto: true,
    market: { format: "Bolsa x 300 g", storage: "Despensa" },
    note: "Crocante y sin cereales: suma textura a tu yogur con muy pocos carbohidratos. Es densa en energía, así que una porción de 30 g rinde bastante.",
  },
  {
    slug: "granola-avena",
    name: "Granola a Base de Avena",
    section: "market",
    menuCategory: "Limona Market",
    description: "Granola horneada a base de avena, en sabor chocolate o banano caramelo.",
    image: "/images/carta/granola-avena.webp",
    price: 37500,
    serving: "Por porción (40 g)",
    nutrients: { protein: 4, carbs: 25, sugars: 7, fat: 7.5, fiber: 3 },
    ingredients: ["Avena en hojuelas", "Semillas", "Ingredientes del sabor elegido"],
    allergens: ["gluten"],
    traces: ["frutos-secos"],
    diet: "vegetariano",
    market: { format: "Bolsa x 350 g", storage: "Despensa" },
    groups: [
      {
        id: "sabor",
        title: "Sabor",
        kind: "single",
        options: [
          { id: "chocolate", label: "Chocolate", price: 0, nutrients: { protein: 0.5, fat: 0.5, fiber: 0.5 } },
          { id: "banano-caramelo", label: "Banano caramelo", price: 0, nutrients: { carbs: 1, sugars: 1 } },
        ],
      },
    ],
    note: "Es la versión con cereal: más carbohidratos que la keto y la fibra soluble de la avena. Es la granola del Bowl La Mona Limona y del Bowl Mona Griega.",
  },
  {
    slug: "mermelada-frutos-rojos",
    name: "Mermelada de Frutos Rojos con Stevia",
    section: "market",
    menuCategory: "Limona Market",
    description: "Mermelada de frutos rojos endulzada con stevia, sin azúcar añadida.",
    image: "/images/carta/mermelada-frutos-rojos.webp",
    price: 26500,
    serving: "Por cucharada (20 g)",
    nutrients: { protein: 0.1, carbs: 4, sugars: 2.5, fat: 0, fiber: 0.6 },
    ingredients: ["Frutos rojos", "Stevia", "Pectina"],
    allergens: [],
    diet: "vegano",
    noAddedSugar: true,
    market: { format: "Frasco x 200 g", storage: "Despensa" },
    note: "Toda la fruta y nada de azúcar añadida. Perfecta con los bagels keto o con yogur griego.",
  },
  {
    slug: "brownie-keto-caja",
    name: "Brownie Keto",
    section: "market",
    menuCategory: "Limona Market",
    description: "Brownies a base de harina de almendras y cacao, endulzados con stevia.",
    image: "/images/carta/brownie-keto-caja.webp",
    price: 44000,
    serving: "Por brownie (60 g aprox.)",
    nutrients: { protein: 5.5, carbs: 6.5, sugars: 1, fat: 20, fiber: 3.5 },
    ingredients: ["Harina de almendras", "Cacao", "Huevo", "Mantequilla", "Stevia"],
    allergens: ["leche", "huevo", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    keto: true,
    market: { format: "Caja x 4 o x 6", storage: "Repostería" },
    groups: [boxes(["Caja x 4", 44000], ["Caja x 6", 66000])],
    note: "El mismo brownie de nuestra cacerola, para llevar. Cacao y almendra sin azúcar añadida: un treat con pocos carbohidratos.",
  },
  {
    slug: "galletas-keto",
    name: "Galletas Keto",
    section: "market",
    menuCategory: "Limona Market",
    description: "Galletas de harina de almendras endulzadas con stevia.",
    image: "/images/carta/galletas-keto.webp",
    price: 48000,
    serving: "Por galleta (45 g aprox.)",
    nutrients: { protein: 5, carbs: 6, sugars: 1, fat: 17, fiber: 3 },
    ingredients: ["Harina de almendras", "Mantequilla", "Huevo", "Stevia"],
    allergens: ["leche", "huevo", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    keto: true,
    market: { format: "Caja x 4 o x 6", storage: "Repostería" },
    groups: [boxes(["Caja x 4", 48000], ["Caja x 6", 72000])],
    note: "Treats elaborados con harina de almendras y endulzados con stevia. Son pequeñas pero muy saciantes por sus grasas.",
  },
  {
    slug: "ferrero-keto",
    name: "Ferrero Keto",
    section: "market",
    menuCategory: "Limona Market",
    description: "Bombones keto de avellana y chocolate, endulzados con stevia.",
    image: "/images/carta/ferrero-keto.webp",
    price: 53400,
    serving: "Por unidad (20 g aprox.)",
    nutrients: { protein: 2.5, carbs: 3, sugars: 0.5, fat: 9, fiber: 1.5 },
    ingredients: ["Avellanas", "Chocolate sin azúcar", "Harina de almendras", "Stevia"],
    allergens: ["leche", "frutos-secos"],
    diet: "vegetariano",
    noAddedSugar: true,
    keto: true,
    market: { format: "Caja x 6 o x 10", storage: "Repostería" },
    groups: [boxes(["Caja x 6", 53400], ["Caja x 10", 89000])],
    note: "Un bocado de chocolate y avellana con menos de 2 g de carbohidratos netos. Ideal para regalar o para el antojo de después del almuerzo.",
  },
];

const PRODUCT_INDEX = new Map(PRODUCTS.map((product) => [product.slug, product]));

export function getProduct(slug: string) {
  return PRODUCT_INDEX.get(slug);
}

export function getSection(id: SectionId) {
  return SECTIONS.find((section) => section.id === id) ?? SECTIONS[0];
}

export function productsIn(section: SectionId) {
  return PRODUCTS.filter((product) => product.section === section);
}

export function relatedProducts(product: Product, limit = 4) {
  const sameSection = PRODUCTS.filter((item) => item.section === product.section && item.slug !== product.slug);
  return sameSection.slice(0, limit);
}
