"use client";

import { useState } from "react";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { addToCart, summarize } from "@/lib/cart";
import { formatINR } from "@/lib/products";
import ContactDetails from "./ContactDetails";

const step = "flex h-9 w-9 items-center justify-center rounded-full hover:bg-slate-100 disabled:opacity-30";

export default function AddToCart({ slug, buyNow = false }: { slug: string; buyNow?: boolean }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [buying, setBuying] = useState(false);
  const { lines, discount, total } = summarize([{ slug, qty }]);

  const add = () => {
    addToCart(slug, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        {/* Cards are narrow on phones, so there the stepper takes the whole row by itself. */}
        <span className={`text-sm font-semibold text-slate-600 ${buyNow ? "" : "hidden sm:inline"}`}>Quantity</span>
        <div className={`flex items-center justify-between rounded-full border border-slate-300 ${buyNow ? "" : "flex-1"}`}>
          <button onClick={() => setQty(qty - 1)} disabled={qty <= 1} aria-label="Decrease quantity" className={step}>
            <Minus size={14} />
          </button>
          <span aria-live="polite" className="w-8 text-center font-semibold">{qty}</span>
          <button onClick={() => setQty(qty + 1)} disabled={qty >= 99} aria-label="Increase quantity" className={step}>
            <Plus size={14} />
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <button onClick={add} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
          {added ? <Check size={16} className="anim-bump" /> : <ShoppingCart size={16} />}
          {added ? "Added" : "Add to cart"}
        </button>
        {buyNow && (
          <button
            onClick={() => setBuying(true)}
            aria-expanded={buying}
            className="flex-1 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Buy now
          </button>
        )}
      </div>
      {buying && (
        <div role="status" className="anim-rise rounded-3xl bg-brand-light p-4">
          <p className="mb-1 font-bold">Contact us to buy this product</p>
          <p className="mb-3 text-sm">
            {qty} × {lines[0]?.product.name} = <strong>{formatINR(total)}</strong>
            {discount > 0 && ` (includes ${formatINR(discount)} printer offer)`}
          </p>
          <ContactDetails />
        </div>
      )}
    </div>
  );
}
