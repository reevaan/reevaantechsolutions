"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Headset, Minus, PartyPopper, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { setQty, summarize, useCart } from "@/lib/cart";
import { offer } from "@/lib/config";
import { formatINR, isPrinter } from "@/lib/products";
import ContactDetails from "@/components/ContactDetails";
import ProductImage from "@/components/ProductImage";

export default function CartView() {
  const items = useCart();
  const { lines, subtotal, discount, total } = summarize(items);
  const [checkingOut, setCheckingOut] = useState(false);

  if (!lines.length) {
    return (
      <p>
        Your cart is empty. <Link href="/search" className="font-semibold text-brand underline">Browse products</Link>
      </p>
    );
  }

  // Savings against the listed MRP, plus the printer offer.
  const saved = lines.reduce((s, l) => s + (l.product.mrp - l.product.price) * l.qty, discount);
  const printers = lines.reduce((s, l) => s + (isPrinter(l.product) ? l.qty : 0), 0);
  const morePrinters = offer.percent && printers > 0 ? offer.minPrinters - printers : 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
      <ul className="stagger divide-y divide-slate-200">
        {lines.map(({ product, qty }) => (
          <li key={product.slug} className="flex gap-4 py-4">
            <div className="h-24 w-24 shrink-0 rounded-xl border border-slate-200 bg-white p-1">
              <ProductImage src={product.image} alt="" sizes="96px" />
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
      <div className="h-fit overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
        <dl className="space-y-1 p-5">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(subtotal)}</dd></div>
          {discount > 0 && <div className="flex justify-between text-brand"><dt>{offer.percent}% printer offer</dt><dd>-{formatINR(discount)}</dd></div>}
          <div className="flex justify-between text-xl font-extrabold"><dt>Total</dt><dd>{formatINR(total)}</dd></div>
        </dl>
        <div className="bg-gradient-to-br from-[#f6f9ff] via-[#eaf2ff] to-[#8db3f7] p-5">
          {saved > 0 && (
            <p className="flex items-center gap-2 text-lg font-extrabold text-brand-dark">
              <PartyPopper size={22} className="anim-wiggle shrink-0" /> You save {formatINR(saved)} on this order!
            </p>
          )}
          {morePrinters > 0 && (
            <p className="mt-2 text-sm">
              Add {morePrinters} more printer to get <strong>{offer.percent}% off</strong> your printers.{" "}
              <Link href="/category/receipt-printer" className="font-semibold text-brand-dark underline">Browse printers</Link>
            </p>
          )}
          <h2 className="mt-4 text-2xl font-extrabold leading-tight">Great choice! Your setup is one tap away.</h2>
          <ul className="my-4 grid grid-cols-2 gap-2 text-sm font-semibold">
            <li className="flex items-center gap-2 rounded-2xl bg-white/80 p-3">
              <ShieldCheck size={22} className="shrink-0 text-brand" /> 3 year warranty
            </li>
            <li className="flex items-center gap-2 rounded-2xl bg-white/80 p-3">
              <Headset size={22} className="shrink-0 text-brand" /> Support 9 AM to 9 PM, all week
            </li>
          </ul>
          <button
            onClick={() => setCheckingOut(true)}
            aria-expanded={checkingOut}
            className="sheen group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-slate-900 py-4 text-lg font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-700"
          >
            Checkout now <ArrowRight size={20} className="transition group-hover:translate-x-1" />
          </button>
          {checkingOut && (
            <div role="status" className="anim-rise mt-4">
              <p className="mb-2 font-bold">Contact us to complete your order of {formatINR(total)}</p>
              <ContactDetails />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
