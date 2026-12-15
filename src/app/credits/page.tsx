import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import credits from "@/lib/photo-credits.json";

export const metadata: Metadata = { title: "Photo Credits" };

export default function CreditsPage() {
  return (
    <InfoPage title="Photo credits">
      <p>Product images are used under open licences, and have been resized, cropped, given white borders or had their backgrounds removed.</p>
      <ul className="divide-y divide-slate-200 text-sm">
        {credits.map((c) => (
          <li key={c.file} className="py-2 [overflow-wrap:anywhere]">
            <a href={c.source} target="_blank" rel="noreferrer" className="font-semibold text-brand underline">{c.title}</a> by {c.author} ({c.license})
          </li>
        ))}
      </ul>
    </InfoPage>
  );
}
