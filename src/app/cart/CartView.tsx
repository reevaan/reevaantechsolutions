"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { clearCart, orderStore, setQty, summarize, useCart } from "@/lib/cart";
import { offer, store } from "@/lib/config";
import { formatINR } from "@/lib/products";
import { ProductImage } from "@/components/ProductArt";

const field = "w-full rounded-lg border border-slate-300 px-3 py-2";

const newOrderId = () => `RV${Date.now().toString(36).toUpperCase()}`;

export default function CartView() {
  const items = useCart();
  const { lines, subtotal, discount, total } = summarize(items);
  const [placed, setPlaced] = useState<{ id: string; url: string } | null>(null);

  if (placed) {
    return (
      <div className="rounded-2xl bg-brand-light p-8 text-center">
        <h2 className="text-2xl font-extrabold">Almost done: send your order</h2>
        <p className="my-3">Order {placed.id} is ready. It is placed once you send the WhatsApp message.</p>
        <a href={placed.url} target="_blank" rel="noreferrer" className="inline-block rounded-full bg-brand px-6 py-3 font-bold text-white">
          Open WhatsApp
        </a>
      </div>
    );
  }

  if (!lines.length) {
    return (
      <p>
        Your cart is empty. <Link href="/search" className="font-semibold text-brand underline">Browse products</Link>
      </p>
    );
  }

  const checkout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const id = newOrderId();
    const message = [
      `New order ${id}`,
      ...lines.map((l) => `${l.qty} x ${l.product.name} = ${formatINR(l.product.price * l.qty)}`),
      ...(discount ? [`Discount: -${formatINR(discount)}`] : []),
      `Total: ${formatINR(total)} (Cash on delivery)`,
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Address: ${data.get("address")} - ${data.get("pincode")}`,
    ].join("\n");
    const url = `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`;

    orderStore.set([{ id, date: new Date().toISOString(), items, total }, ...orderStore.get()]);
    window.open(url, "_blank", "noopener");
    clearCart();
    setPlaced({ id, url });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
      <ul className="divide-y divide-slate-200">
        {lines.map(({ product, qty }) => (
          <li key={product.slug} className="flex gap-4 py-4">
            <div className="h-24 w-24 shrink-0 rounded-xl bg-slate-50 p-2">
              <ProductImage product={product} />
            </div>
            <div className="flex-1">
              <Link href={`/product/${product.slug}`} className="font-semibold">{product.name}</Link>
              <p className="text-slate-500">{formatINR(product.price)}</p>
              <div className="mt-2 flex items-center gap-3">
                <button onClick={() => setQty(product.slug, qty - 1)} aria-label="Decrease quantity" className="rounded border p-1"><Minus size={14} /></button>
                <span>{qty}</span>
                <button onClick={() => setQty(product.slug, qty + 1)} aria-label="Increase quantity" className="rounded border p-1"><Plus size={14} /></button>
                <button onClick={() => setQty(product.slug, 0)} aria-label="Remove item" className="ml-3 text-red-600"><Trash2 size={16} /></button>
              </div>
            </div>
            <p className="font-bold">{formatINR(product.price * qty)}</p>
          </li>
        ))}
      </ul>
      <div className="h-fit rounded-2xl border border-slate-200 p-5">
        <dl className="space-y-1">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(subtotal)}</dd></div>
          {discount > 0 && <div className="flex justify-between text-brand"><dt>{offer.percent}% printer offer</dt><dd>-{formatINR(discount)}</dd></div>}
          <div className="flex justify-between text-xl font-extrabold"><dt>Total</dt><dd>{formatINR(total)}</dd></div>
        </dl>
        <form onSubmit={checkout} className="mt-5 space-y-3">
          <h2 className="font-bold">Delivery details</h2>
          <input name="name" required placeholder="Full name" aria-label="Full name" autoComplete="name" className={field} />
          <input name="phone" required type="tel" pattern="[0-9+ ]{10,15}" placeholder="Mobile number" aria-label="Mobile number" autoComplete="tel" className={field} />
          <textarea name="address" required placeholder="Address" aria-label="Address" autoComplete="street-address" rows={3} className={field} />
          <input name="pincode" required pattern="[0-9]{6}" inputMode="numeric" placeholder="PIN code" aria-label="PIN code" autoComplete="postal-code" className={field} />
          <button disabled={!store.whatsapp} className="w-full rounded-full bg-brand py-3 font-bold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50">
            Order on WhatsApp (Cash on delivery)
          </button>
          {!store.whatsapp && <p className="text-sm text-red-600">Ordering is not set up yet: add the store WhatsApp number in src/lib/config.ts.</p>}
        </form>
      </div>
    </div>
  );
}
