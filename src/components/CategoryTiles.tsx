import Link from "next/link";
import ProductImage from "./ProductImage";
import Reveal from "./Reveal";

type Tile = { slug: string; name: string; image: string };

export default function CategoryTiles({ items }: { items: readonly Tile[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((c, i) => (
        <Reveal key={c.slug} delay={(i % 5) * 70} className="h-full">
        <Link href={`/category/${c.slug}`} className="group block h-full rounded-2xl border border-slate-200 bg-white p-3 text-center text-sm font-semibold transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-md">
          <span className="mb-2 block h-32 transition duration-300 group-hover:scale-110">
            <ProductImage src={c.image} alt="" sizes="200px" />
          </span>
          {c.name}
        </Link>
        </Reveal>
      ))}
    </div>
  );
}
