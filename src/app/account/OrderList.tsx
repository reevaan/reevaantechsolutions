"use client";

import { orderStore } from "@/lib/cart";
import { formatINR, getProduct } from "@/lib/products";

export default function OrderList() {
  const orders = orderStore.use();
  if (!orders.length) return <p>No orders from this device yet.</p>;
  return (
    <ul className="space-y-4">
      {orders.map((o) => (
        <li key={o.id} className="rounded-2xl border border-slate-200 p-5">
          <p className="flex justify-between font-bold">
            <span>{o.id}</span>
            <span>{formatINR(o.total)}</span>
          </p>
          <p className="text-sm text-slate-500">{new Date(o.date).toLocaleString("en-IN")}</p>
          {o.items.map((i) => (
            <p key={i.slug}>{i.qty} x {getProduct(i.slug)?.name ?? i.slug}</p>
          ))}
        </li>
      ))}
    </ul>
  );
}
