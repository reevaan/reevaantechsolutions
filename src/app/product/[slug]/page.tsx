import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageSkeleton from "@/components/PageSkeleton";
import { Check } from "lucide-react";
import AddToCart from "@/components/AddToCart";
import { ProductImage } from "@/components/ProductArt";
import { ProductGrid } from "@/components/ProductCard";
import { formatINR, getCategory, getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product?.name, description: product?.description };
}

export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: Pick<PageProps<"/product/[slug]">, "params">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <nav className="mb-5 text-sm text-slate-500">
        <Link href="/">Home</Link> / <Link href={`/category/${category.slug}`}>{category.name}</Link>
      </nav>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="aspect-square rounded-3xl bg-slate-50 p-8">
          <ProductImage product={product} />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold">{product.name}</h1>
          <p className="mt-4">
            <span className="text-3xl font-bold">{formatINR(product.price)}</span>{" "}
            <span className="text-slate-400 line-through">{formatINR(product.mrp)}</span>
          </p>
          <p className="mt-4 text-slate-600">{product.description}</p>
          <ul className="my-6 space-y-2">
            {product.features.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check size={18} className="text-brand" /> {f}
              </li>
            ))}
          </ul>
          <AddToCart slug={product.slug} buyNow />
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-2xl font-extrabold">Related products</h2>
          <ProductGrid items={related} />
        </section>
      )}
    </div>
  );
}
