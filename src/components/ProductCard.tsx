import { buyLink, product as findProduct, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const buy = buyLink(product);
  return (
    <div className="not-prose bg-white rounded-3xl p-6 sm:p-7 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      <h3 className="text-xl font-extrabold text-ink leading-tight">{product.name}</h3>
      <p className="mt-2 text-ink/80 leading-relaxed">{product.summary}</p>
      <p className="mt-4 text-sm font-bold text-ink">Titta efter</p>
      <ul className="mt-1.5 space-y-1 text-[0.95rem] text-ink/80">
        {product.lookFor.map((l) => (
          <li key={l} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-olive" />
            {l}
          </li>
        ))}
      </ul>
      <a
        href={buy.url}
        target="_blank"
        rel={buy.sponsored ? "sponsored nofollow noopener" : "nofollow noopener"}
        className="btn-olive mt-5 py-2.5 text-[0.95rem]"
      >
        {buy.label}
        <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

/** Produktkort inne i en guide, utpekade med id från data/products.json. */
export function Products({ ids }: { ids: string[] }) {
  return (
    <div className="not-prose my-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {ids.map((id) => (
          <ProductCard key={id} product={findProduct(id)} />
        ))}
      </div>
      <p className="mt-3 text-sm text-ink/60">
        Länkarna till butiker kan vara affiliatelänkar. Köper du via dem kan vi få en liten ersättning, utan att priset
        påverkas.
      </p>
    </div>
  );
}
