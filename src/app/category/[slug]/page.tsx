import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageSkeleton from "@/components/PageSkeleton";
import { ProductGrid } from "@/components/ProductCard";
import { categories, getCategory, products } from "@/lib/products";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const category = getCategory((await params).slug);
  return { title: category?.name, description: category?.blurb };
}

export default function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: Pick<PageProps<"/category/[slug]">, "params">) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10">
      <h1 className="text-3xl font-extrabold">{category.name}</h1>
      <p className="mb-6 mt-1 text-slate-500">{category.blurb}</p>
      <ProductGrid items={products.filter((p) => p.category === category.slug)} />
    </div>
  );
}
