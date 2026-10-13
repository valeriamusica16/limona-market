import {
  ALLERGENS,
  TAG_IDS,
  type Allergen,
  type Diet,
  type Nutrients,
  type OptionGroup,
  type Product,
  type ProductOption,
  type TagId,
} from "@/lib/menu";

export type ProductConfig = Record<string, string[]>;

export type Selection = {
  group: OptionGroup;
  option: ProductOption;
};

export const HIGH_PROTEIN_GRAMS = 20;
const KETO_NET_CARBS = 15;
const NUTRIENT_KEYS = ["protein", "carbs", "sugars", "fat", "fiber"] as const;
const DIET_RANK: Record<Diet, number> = { vegano: 0, vegetariano: 1, omnivoro: 2 };
const NO_CHOICE = "ninguna";

export function groupsOf(product: Product): readonly OptionGroup[] {
  return product.groups ?? [];
}

function defaultsFor(group: OptionGroup) {
  if (group.kind === "single") return [group.defaults?.[0] ?? group.options[0].id];
  return group.defaults ?? [];
}

export function defaultConfig(product: Product): ProductConfig {
  return Object.fromEntries(groupsOf(product).map((group) => [group.id, defaultsFor(group)]));
}

export function normalizeConfig(product: Product, config: Partial<ProductConfig>): ProductConfig {
  const normalized: ProductConfig = {};
  for (const group of groupsOf(product)) {
    const requested = config[group.id];
    const picked = Array.isArray(requested)
      ? group.options.map((option) => option.id).filter((id) => requested.includes(id))
      : [];
    if (group.kind === "single") {
      normalized[group.id] = picked.length > 0 ? [picked[0]] : defaultsFor(group);
      continue;
    }
    const limited = group.max ? picked.slice(0, group.max) : picked;
    normalized[group.id] = Array.isArray(requested) && limited.length >= (group.min ?? 0) ? limited : defaultsFor(group);
  }
  return normalized;
}

export function selectionFor(product: Product, config: ProductConfig): Selection[] {
  return groupsOf(product).flatMap((group) => {
    const ids = config[group.id] ?? [];
    return group.options.filter((option) => ids.includes(option.id)).map((option) => ({ group, option }));
  });
}

function roundTenth(value: number) {
  return Math.round(value * 10) / 10;
}

export function nutrientsFor(product: Product, config: ProductConfig): Nutrients {
  const total = { ...product.nutrients };
  for (const { option } of selectionFor(product, config)) {
    for (const key of NUTRIENT_KEYS) total[key] += option.nutrients?.[key] ?? 0;
  }
  return {
    protein: roundTenth(total.protein),
    carbs: roundTenth(total.carbs),
    sugars: roundTenth(total.sugars),
    fat: roundTenth(total.fat),
    fiber: roundTenth(total.fiber),
  };
}

export function energyOf(nutrients: Nutrients) {
  return 4 * nutrients.protein + 4 * nutrients.carbs + 9 * nutrients.fat;
}

export function kcalOf(nutrients: Nutrients) {
  return Math.round(energyOf(nutrients));
}

export function netCarbsOf(nutrients: Nutrients) {
  return Math.max(0, roundTenth(nutrients.carbs - nutrients.fiber));
}

export function energyShares(nutrients: Nutrients) {
  const total = energyOf(nutrients) || 1;
  return {
    protein: ((4 * nutrients.protein) / total) * 100,
    carbs: ((4 * nutrients.carbs) / total) * 100,
    fat: ((9 * nutrients.fat) / total) * 100,
  };
}

export function priceFor(product: Product, config: ProductConfig) {
  let base = product.price;
  let extras = 0;
  for (const { group, option } of selectionFor(product, config)) {
    if (group.pricing === "absolute") base = option.price;
    else extras += option.price;
  }
  return base + extras;
}

export function allergensFor(product: Product, config: ProductConfig): Allergen[] {
  const found = new Set<Allergen>(product.allergens);
  for (const { option } of selectionFor(product, config)) option.allergens?.forEach((item) => found.add(item));
  return ALLERGENS.filter((allergen) => found.has(allergen));
}

export function tracesFor(product: Product, config: ProductConfig): Allergen[] {
  const contained = new Set(allergensFor(product, config));
  const found = new Set<Allergen>(product.traces ?? []);
  for (const { option } of selectionFor(product, config)) option.traces?.forEach((item) => found.add(item));
  return ALLERGENS.filter((allergen) => found.has(allergen) && !contained.has(allergen));
}

export function dietFor(product: Product, config: ProductConfig): Diet {
  return selectionFor(product, config).reduce<Diet>((diet, { option }) => {
    if (!option.diet) return diet;
    return DIET_RANK[option.diet] > DIET_RANK[diet] ? option.diet : diet;
  }, product.diet);
}

export function noAddedSugarFor(product: Product, config: ProductConfig) {
  return Boolean(product.noAddedSugar) && !selectionFor(product, config).some(({ option }) => option.addedSugar);
}

export function ketoFor(product: Product, config: ProductConfig) {
  const selection = selectionFor(product, config);
  if (product.keto === "auto") {
    return noAddedSugarFor(product, config) && netCarbsOf(nutrientsFor(product, config)) <= KETO_NET_CARBS;
  }
  let keto = product.keto === true;
  for (const { group, option } of selection) {
    if (option.keto === undefined) continue;
    if (group.kind === "single") keto = option.keto;
    else if (!option.keto) keto = false;
  }
  return keto;
}

export function tagsFor(product: Product, config: ProductConfig): TagId[] {
  const allergens = allergensFor(product, config);
  const diet = dietFor(product, config);
  const tags = new Set<TagId>();
  if (noAddedSugarFor(product, config)) tags.add("sin-azucar-anadida");
  if (!allergens.includes("gluten")) tags.add("sin-gluten");
  if (ketoFor(product, config)) tags.add("keto");
  if (diet !== "omnivoro") tags.add("vegetariano");
  if (diet === "vegano") tags.add("vegano");
  if (!allergens.includes("leche")) tags.add("sin-lacteos");
  if (nutrientsFor(product, config).protein >= HIGH_PROTEIN_GRAMS) tags.add("alto-en-proteina");
  return TAG_IDS.filter((tag) => tags.has(tag));
}

const DISPLAY_PRIORITY: readonly TagId[] = [
  "keto",
  "sin-azucar-anadida",
  "vegano",
  "vegetariano",
  "alto-en-proteina",
  "sin-gluten",
  "sin-lacteos",
];

export function displayTagsFor(product: Product, config: ProductConfig, limit = DISPLAY_PRIORITY.length) {
  const tags = tagsFor(product, config);
  const vegan = tags.includes("vegano");
  return DISPLAY_PRIORITY.filter(
    (tag) => tags.includes(tag) && !(vegan && (tag === "vegetariano" || tag === "sin-lacteos")),
  ).slice(0, limit);
}

export function matchesTags(product: Product, config: ProductConfig, wanted: readonly TagId[]) {
  if (wanted.length === 0) return true;
  const tags = tagsFor(product, config);
  return wanted.every((tag) => tags.includes(tag));
}

function singleCombinations(product: Product) {
  const base = defaultConfig(product);
  return groupsOf(product)
    .filter((group) => group.kind === "single")
    .reduce<ProductConfig[]>(
      (configs, group) => configs.flatMap((config) => group.options.map((option) => ({ ...config, [group.id]: [option.id] }))),
      [base],
    );
}

export function bestConfigFor(product: Product, wanted: readonly TagId[]) {
  const configs = singleCombinations(product);
  return configs.find((config) => matchesTags(product, config, wanted)) ?? null;
}

export function choicesFor(product: Product, config: ProductConfig) {
  return selectionFor(product, config)
    .filter(({ option }) => option.id !== NO_CHOICE)
    .map(({ option }) => option.label);
}

export function ingredientsFor(product: Product, config: ProductConfig) {
  const chosen = selectionFor(product, config)
    .filter(({ option }) => option.id !== NO_CHOICE && option.nutrients !== undefined)
    .map(({ option }) => (option.detail && /\d/.test(option.detail) ? `${option.label} (${option.detail})` : option.label));
  return [...product.ingredients, ...chosen];
}

export function imageFor(product: Product, config: ProductConfig) {
  return selectionFor(product, config).find(({ option }) => option.image)?.option.image ?? product.image;
}

export function configKey(slug: string, config: ProductConfig) {
  const parts = Object.keys(config)
    .sort()
    .map((group) => `${group}:${[...config[group]].sort().join("+")}`);
  return [slug, ...parts].join("|");
}

export function sameConfig(a: ProductConfig, b: ProductConfig) {
  return configKey("", a) === configKey("", b);
}

export function toggleOption(product: Product, config: ProductConfig, groupId: string, optionId: string): ProductConfig {
  const group = groupsOf(product).find((item) => item.id === groupId);
  if (!group || !group.options.some((option) => option.id === optionId)) return config;
  if (group.kind === "single") return { ...config, [groupId]: [optionId] };
  const current = config[groupId] ?? [];
  if (current.includes(optionId)) {
    if (current.length <= (group.min ?? 0)) return config;
    return { ...config, [groupId]: current.filter((id) => id !== optionId) };
  }
  if (group.max && current.length >= group.max) return config;
  return normalizeConfig(product, { ...config, [groupId]: [...current, optionId] });
}

export function canToggle(group: OptionGroup, config: ProductConfig, optionId: string) {
  if (group.kind === "single") return true;
  const current = config[group.id] ?? [];
  if (current.includes(optionId)) return current.length > (group.min ?? 0);
  return !group.max || current.length < group.max;
}

export function configToSearch(product: Product, config: ProductConfig) {
  const defaults = defaultConfig(product);
  const params = new URLSearchParams();
  for (const group of groupsOf(product)) {
    const ids = config[group.id] ?? [];
    if (configKey("", { [group.id]: ids }) === configKey("", { [group.id]: defaults[group.id] ?? [] })) continue;
    params.set(group.id, ids.join("."));
  }
  const query = params.toString();
  return query ? `?${query}` : "";
}

export function configFromSearch(product: Product, search: string): ProductConfig {
  const params = new URLSearchParams(search);
  const requested: ProductConfig = {};
  for (const group of groupsOf(product)) {
    const value = params.get(group.id);
    requested[group.id] = value === null ? defaultConfig(product)[group.id] : value.split(".").filter(Boolean);
  }
  return normalizeConfig(product, requested);
}

export function hrefFor(product: Product, config?: ProductConfig) {
  return `/carta/${product.slug}${config ? configToSearch(product, config) : ""}`;
}

export function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function matchesQuery(product: Product, query: string) {
  const terms = normalizeText(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const haystack = normalizeText(
    [
      product.name,
      product.description,
      product.menuCategory,
      ...product.ingredients,
      ...groupsOf(product).flatMap((group) => group.options.map((option) => option.label)),
    ].join(" "),
  );
  return terms.every((term) => haystack.includes(term));
}
