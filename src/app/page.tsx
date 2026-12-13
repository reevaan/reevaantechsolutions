import Link from "next/link";
import Hero from "@/components/Hero";
import { Applications, WhyChoose, WhyUs } from "@/components/HomeSections";
import { Art } from "@/components/ProductArt";
import { ProductGrid } from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

const featured = ["rv-r80", "rv-l400", "rv-r58", "rv-s2w", "rv-pos10", "rv-r80w", "rv-l230", "roll-80"];

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-7xl space-y-14 px-4 pt-12">
        <section>
          <h2 className="mb-5 text-2xl font-extrabold">Shop by category</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((c) => (
              <Link key={c.slug} href={`/category/${c.slug}`} className="rounded-2xl bg-slate-50 p-3 text-center text-sm font-semibold hover:bg-brand-light">
                <Art kind={c.art} className="mx-auto mb-2 h-24" />
                {c.name}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2 className="mb-5 text-2xl font-extrabold">Featured products</h2>
          <ProductGrid items={featured.flatMap((s) => products.filter((p) => p.slug === s))} />
        </section>
        <WhyUs />
        <Applications />
        <WhyChoose />
      </div>
    </>
  );
}
