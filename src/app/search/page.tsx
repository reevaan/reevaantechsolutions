import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductGrid } from "@/components/ProductCard";
import { getCategory, products } from "@/lib/products";

export const metadata: Metadata = { title: "Search" };

async function Results({ searchParams }: Pick<PageProps<"/search">, "searchParams">) {
  const params = await searchParams;
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : (v ?? "")).trim();
  const q = first(params.q);
  const category = getCategory(first(params.category));
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = products.filter((p) => {
    if (category && p.category !== category.slug) return false;
    const text = `${p.name} ${getCategory(p.category)!.name} ${p.description} ${p.features.join(" ")}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
  return (
    <>
      <h1 className="mb-6 text-2xl font-extrabold">{q ? `Results for “${q}”${category ? ` in ${category.name}` : ""} (${found.length})` : (category?.name ?? "All products")}</h1>
      {found.length ? <ProductGrid items={found} /> : <p>No products matched. Try a shorter search.</p>}
    </>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10">
      <Suspense fallback={<p>Searching…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
