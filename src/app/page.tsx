import Hero from "@/components/Hero";
import { Applications, WhyChoose, WhyUs } from "@/components/HomeSections";
import Reveal from "@/components/Reveal";
import CategoryTiles from "@/components/CategoryTiles";
import { ProductGrid } from "@/components/ProductCard";
import { computerCategories, posCategories, products } from "@/lib/products";

const featured = ["rv-r80", "rv-l400", "rv-r58", "rv-s2w", "rv-pos10", "rv-r80w", "rv-l230", "roll-80"];

const computerPicks = ["cpu-6core", "mb-atx", "gpu-gaming", "ssd-nvme-1tb", "case-mid", "monitor-22", "kbd-wireless", "mouse-wireless"];
const pick = (slugs: string[]) => slugs.flatMap((s) => products.filter((p) => p.slug === s));

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-7xl space-y-14 px-4 pt-12">
        <section>
          <Reveal><h2 className="mb-5 text-2xl font-extrabold">Shop by category</h2></Reveal>
          <CategoryTiles items={posCategories} />
        </section>
        <section>
          <Reveal><h2 className="mb-5 text-2xl font-extrabold">Computer components</h2></Reveal>
          <CategoryTiles items={computerCategories} />
        </section>
        <section>
          <Reveal><h2 className="mb-5 text-2xl font-extrabold">Featured products</h2></Reveal>
          <ProductGrid items={pick(featured)} />
        </section>
        <section>
          <Reveal><h2 className="mb-5 text-2xl font-extrabold">Popular computer parts</h2></Reveal>
          <ProductGrid items={pick(computerPicks)} />
        </section>
        <WhyUs />
        <Applications />
        <WhyChoose />
      </div>
    </>
  );
}
