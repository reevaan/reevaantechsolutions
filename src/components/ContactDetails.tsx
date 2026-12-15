import { store } from "@/lib/config";

// Reads the store details from src/lib/config.ts; empty ones show as "Coming soon".
export default function ContactDetails() {
  const rows = [
    { label: "Phone", value: store.phone, href: `tel:${store.phone.replace(/\s/g, "")}` },
    { label: "WhatsApp", value: store.whatsapp, href: `https://wa.me/${store.whatsapp}` },
    { label: "Email", value: store.email, href: `mailto:${store.email}` },
    { label: "Address", value: store.address },
  ];
  return (
    <dl className="stagger divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {rows.map(({ label, value, href }) => (
        <div key={label} className="flex gap-4 px-5 py-3">
          <dt className="w-24 shrink-0 font-bold">{label}</dt>
          <dd className="min-w-0 [overflow-wrap:anywhere]">
            {!value ? <span className="text-slate-400">Coming soon</span> : href ? <a href={href} className="text-brand underline">{value}</a> : value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
