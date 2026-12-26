import { Product, products } from "./products";

export const popularSearches = [
  "mini dress",
  "corset",
  "new collection",
  "party outfit",
  "pink dress",
  "night look",
];

// Words that say nothing about which product is wanted
const fillerWords = ["collection", "outfit", "look", "a", "the", "for", "with"];

// Words shoppers use that the product data puts differently
const relatedWords: Record<string, string[]> = {
  dresses: ["dress"],
  night: ["midnight", "evening"],
  party: ["glamour", "shiny", "gala"],
};

// "Élanor" and "elanor" should find the same dress
const toWords = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

const index = products.map((product) => {
  const main = toWords(
    [
      product.title,
      product.category,
      ...(product.tags ?? []),
      ...(product.colors ?? []).map((color) => color.name),
    ].join(" "),
  );
  // Most dresses are not tagged as such, so mark everything that is not a separate
  if (!main.some((word) => ["skirt", "blouse", "set"].includes(word))) {
    main.push("dress");
  }
  return { product, main, description: toWords(product.description ?? "") };
});

// Every word must match. Matches in the title, tags or color come before
// matches that are only in the description.
export const searchProducts = (query: string): Product[] => {
  const allWords = toWords(query);
  const meaningful = allWords.filter((word) => !fillerWords.includes(word));
  const words = meaningful.length > 0 ? meaningful : allWords;
  if (words.length === 0) return [];

  const strong: Product[] = [];
  const weak: Product[] = [];

  index.forEach(({ product, main, description }) => {
    const inMain = (word: string) =>
      [word, ...(relatedWords[word] ?? [])].some((option) =>
        main.some((entry) => entry.startsWith(option)),
      );

    if (words.every(inMain)) strong.push(product);
    else if (words.every((word) => inMain(word) || description.includes(word)))
      weak.push(product);
  });

  return [...strong, ...weak];
};

const suggestionPool = Array.from(
  new Set([
    ...popularSearches,
    ...products.flatMap((product) => product.tags ?? []),
    ...products.map((product) => product.title),
  ]),
);

export const getSuggestions = (query: string, limit = 6): string[] => {
  const typed = toWords(query).join(" ");
  if (!typed) return [];
  return suggestionPool
    .filter((item) => {
      const text = toWords(item).join(" ");
      return text !== typed && ` ${text}`.includes(` ${typed}`);
    })
    .slice(0, limit);
};
