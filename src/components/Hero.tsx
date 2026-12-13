"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { offer } from "@/lib/config";
import type { ArtKind } from "@/lib/products";
import { Art } from "./ProductArt";

const slides: { title: string; accent: string; text: string; cta: string; href: string; back: ArtKind[]; front: ArtKind[] }[] = [
  {
    title: offer.percent ? `Buy Any ${offer.minPrinters} Printers &` : "Printers for",
    accent: offer.percent ? `${offer.percent}% Off` : "Every Business",
    text: "Choose from our range of receipt and label printers for your business.",
    cta: "Explore printers",
    href: "/category/receipt-printer",
    back: ["receipt", "receipt", "receipt"],
    front: ["receipt", "label", "roll"],
  },
  {
    title: "Faster billing with",
    accent: "Smart POS",
    text: "Billing machines and barcode scanners that keep your queue moving.",
    cta: "Shop POS machines",
    href: "/category/pos-billing-machine",
    back: ["pos", "pos"],
    front: ["scanner", "receipt", "scanner"],
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-l from-[#7fdcd0] via-[#eefbf9] to-[#f3e6d6]">
      <div className="mx-auto grid max-w-[1800px] items-center gap-6 px-6 py-10 lg:min-h-[560px] lg:grid-cols-[2fr_3fr] lg:px-32">
        <div>
          <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-4xl min-[90rem]:text-5xl min-[106rem]:text-6xl">
            {slide.title}
            <br />
            {offer.percent > 0 && active === 0 && "Get "}
            <span className="text-brand">{slide.accent}</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg xl:text-2xl">{slide.text}</p>
          <Link href={slide.href} className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 font-bold text-white hover:bg-brand-dark">
            {slide.cta} <ArrowRight size={20} />
          </Link>
        </div>
        <div key={active}>
          <div className="flex items-end justify-center">
            {slide.back.map((k, i) => <Art key={i} kind={k} className="w-1/3 max-w-64" />)}
          </div>
          <div className="relative -mt-4 flex items-end justify-center">
            {slide.front.map((k, i) => <Art key={i} kind={k} className="w-1/3 max-w-60" />)}
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button key={s.href} onClick={() => setActive(i)} aria-label={`Show slide ${i + 1}`} className={`h-2 rounded-full ${i === active ? "w-10 bg-slate-800" : "w-2 bg-slate-400"}`} />
        ))}
      </div>
    </section>
  );
}
