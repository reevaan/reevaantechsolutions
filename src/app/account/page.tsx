import type { Metadata } from "next";
import OrderList from "./OrderList";

export const metadata: Metadata = { title: "My Orders" };

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-10">
      <h1 className="text-3xl font-extrabold">My orders</h1>
      <p className="mb-6 mt-1 text-slate-500">Orders started from this browser.</p>
      <OrderList />
    </div>
  );
}
