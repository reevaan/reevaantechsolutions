import type { Metadata } from "next";
import CategoryTiles from "@/components/CategoryTiles";
import { ProductGrid } from "@/components/ProductCard";
import { computerCategories, products } from "@/lib/products";

export const metadata: Metadata = { title: "Computers", description: "Processors, motherboards, graphics cards, storage and other computer parts." };

export default function ComputersPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 pt-10">
      <h1 className="text-3xl font-extrabold">Computers</h1>
      <CategoryTiles items={computerCategories} />
      {computerCategories.map((c) => (
        <section key={c.slug}>
          <h2 className="mb-5 text-2xl font-extrabold">{c.name}</h2>
          <ProductGrid items={products.filter((p) => p.category === c.slug)} />
        </section>
      ))}
    </div>
  );
}
