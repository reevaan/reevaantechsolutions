import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { store } from "@/lib/config";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  const rows = [
    ["Phone", store.phone],
    ["WhatsApp", store.whatsapp],
    ["Email", store.email],
    ["Address", store.address],
  ];
  return (
    <InfoPage title="Contact Us">
      <p>Questions about a product, bulk pricing or setup? Get in touch.</p>
      <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
        {rows.map(([label, value]) => (
          <div key={label} className="flex gap-6 px-5 py-3">
            <dt className="w-24 font-bold">{label}</dt>
            <dd>{value || <span className="text-slate-400">Coming soon</span>}</dd>
          </div>
        ))}
      </dl>
    </InfoPage>
  );
}
