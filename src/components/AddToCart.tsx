"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ShoppingCart } from "lucide-react";
import { addToCart } from "@/lib/cart";

export default function AddToCart({ slug, buyNow = false }: { slug: string; buyNow?: boolean }) {
  const [added, setAdded] = useState(false);
  const router = useRouter();

  const add = () => {
    addToCart(slug);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button onClick={add} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
        {added ? <Check size={16} /> : <ShoppingCart size={16} />}
        {added ? "Added" : "Add to cart"}
      </button>
      {buyNow && (
        <button
          onClick={() => {
            addToCart(slug);
            router.push("/cart");
          }}
          className="flex-1 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
        >
          Buy now
        </button>
      )}
    </div>
  );
}
