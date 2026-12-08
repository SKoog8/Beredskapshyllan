import data from "../../data/products.json";

export interface Product {
  id: string;
  name: string;
  /** Ämnet produkten hör till (slug i src/lib/topics.ts) */
  topic: string;
  summary: string;
  /** Det här ska du titta efter när du köper */
  lookFor: string[];
  /** Länk till Amazon.se utan partner-tagg – taggen läggs på automatiskt. */
  amazon?: string;
  /** Annan butik, t.ex. via Adtraction. sponsored: true om länken är en affiliatelänk. */
  shop?: { name: string; url: string; sponsored?: boolean };
}

export const amazonTag: string = data.amazonTag;
export const PRODUCTS: Product[] = data.products;

export function product(id: string): Product {
  const p = PRODUCTS.find((p) => p.id === id);
  if (!p) throw new Error(`Okänd produkt: ${id}`);
  return p;
}

export const productsIn = (topicSlug: string) => PRODUCTS.filter((p) => p.topic === topicSlug);

// Amazon kräver att partner-taggen finns i länken för att köpet ska räknas.
function withAmazonTag(url: string): string {
  if (!amazonTag) return url;
  const u = new URL(url);
  u.searchParams.set("tag", amazonTag);
  return u.href;
}

/** Var produkten köps: en egen butik i första hand, annars Amazon. */
export function buyLink(p: Product): { url: string; label: string; sponsored: boolean } {
  if (p.shop) return { url: p.shop.url, label: `Se hos ${p.shop.name}`, sponsored: p.shop.sponsored ?? false };
  if (p.amazon) return { url: withAmazonTag(p.amazon), label: "Se utbud och priser", sponsored: Boolean(amazonTag) };
  throw new Error(`Produkten ${p.id} saknar länk`);
}
