"use client";

import { useSyncExternalStore } from "react";
import { offer } from "./config";
import { getProduct, isPrinter } from "./products";

// Small localStorage-backed store for the cart and past orders.
function createStore<T>(key: string, empty: T) {
  const listeners = new Set<() => void>();
  let raw: string | null = null;
  let value = empty;

  const get = () => {
    const next = localStorage.getItem(key);
    if (next !== raw) {
      raw = next;
      try {
        value = next ? (JSON.parse(next) as T) : empty;
      } catch {
        value = empty;
      }
    }
    return value;
  };
  const set = (next: T) => {
    localStorage.setItem(key, JSON.stringify(next));
    listeners.forEach((l) => l());
  };
  const subscribe = (l: () => void) => {
    listeners.add(l);
    window.addEventListener("storage", l);
    return () => {
      listeners.delete(l);
      window.removeEventListener("storage", l);
    };
  };
  const use = () => useSyncExternalStore(subscribe, get, () => empty);
  return { get, set, use };
}

export type CartItem = { slug: string; qty: number };
export type Order = { id: string; date: string; items: CartItem[]; total: number };

const cartStore = createStore<CartItem[]>("reevaan-cart", []);
export const orderStore = createStore<Order[]>("reevaan-orders", []);

export const useCart = cartStore.use;
export const clearCart = () => cartStore.set([]);

export function setQty(slug: string, qty: number) {
  const items = cartStore.get();
  if (qty <= 0) return cartStore.set(items.filter((i) => i.slug !== slug));
  const next = Math.min(qty, 99);
  cartStore.set(
    items.some((i) => i.slug === slug)
      ? items.map((i) => (i.slug === slug ? { ...i, qty: next } : i))
      : [...items, { slug, qty: next }],
  );
}

export function addToCart(slug: string, qty = 1) {
  const current = cartStore.get().find((i) => i.slug === slug)?.qty ?? 0;
  setQty(slug, current + qty);
}

export function summarize(items: CartItem[]) {
  const lines = items.flatMap((i) => {
    const product = getProduct(i.slug);
    return product ? [{ product, qty: i.qty }] : [];
  });
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const printers = lines.filter((l) => isPrinter(l.product));
  const printerCount = printers.reduce((s, l) => s + l.qty, 0);
  const discount =
    printerCount >= offer.minPrinters
      ? Math.round((printers.reduce((s, l) => s + l.product.price * l.qty, 0) * offer.percent) / 100)
      : 0;
  return { lines, subtotal, discount, total: subtotal - discount };
}
