import type { Metadata } from "next";
import CartView from "./CartView";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="mb-6 text-3xl font-extrabold">Your cart</h1>
      <CartView />
    </div>
  );
}
