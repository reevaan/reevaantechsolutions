import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { isPrinter, products } from "@/lib/products";

export const metadata: Metadata = { title: "Drivers" };

export default function DriversPage() {
  return (
    <InfoPage title="Drivers">
      <p>
        Downloads are being added. Need a driver now? <Link href="/contact" className="text-brand underline">Contact us</Link> with your model number.
      </p>
      <ul className="divide-y divide-slate-200">
        {products.filter(isPrinter).map((p) => (
          <li key={p.slug} className="py-3">{p.name}</li>
        ))}
      </ul>
    </InfoPage>
  );
}
