import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Demo" };

export default function DemoPage() {
  return (
    <InfoPage title="Product demo">
      <p>Want to see a printer or billing machine in action before you buy?</p>
      <Link href="/contact" className="inline-block rounded-full bg-brand px-6 py-3 font-bold text-white">Request a demo</Link>
    </InfoPage>
  );
}
