import Link from "next/link";
import { formatINR, type Product } from "@/lib/products";
import ProductImage from "./ProductImage";
import AddToCart from "./AddToCart";
import Reveal from "./Reveal";

export default function ProductCard({ product }: { product: Product }) {
  const off = Math.round((1 - product.price / product.mrp) * 100);
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 h-full transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/product/${product.slug}`} className="relative block">
        <span className="sheen absolute left-0 top-0 overflow-hidden rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-white">{off}% OFF</span>
        <div className="aspect-square rounded-xl bg-white p-2 transition group-hover:scale-[1.03]">
          <ProductImage src={product.image} alt={product.name} sizes="(min-width: 1024px) 280px, 45vw" />
        </div>
        <h3 className="mt-3 line-clamp-2 min-h-12 font-semibold">{product.name}</h3>
      </Link>
      <p className="mt-1 mb-3">
        <span className="text-lg font-bold">{formatINR(product.price)}</span>{" "}
        <span className="text-sm text-slate-400 line-through">{formatINR(product.mrp)}</span>
      </p>
      <AddToCart slug={product.slug} />
    </article>
  );
}

export const ProductGrid = ({ items }: { items: Product[] }) => (
  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
    {items.map((p, i) => (
      <Reveal key={p.slug} delay={(i % 4) * 80} className="h-full">
        <ProductCard product={p} />
      </Reveal>
    ))}
  </div>
);
