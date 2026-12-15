"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { offer } from "@/lib/config";

// Printer photos are cut-outs (transparent PNG); POS photos keep their background and sit in cards.
type Photo = { src: string; alt: string; width: number; height: number; className: string };

const cutout = "h-auto drop-shadow-xl";
const card = "h-auto rounded-2xl shadow-xl ring-4 ring-white";

const slides: { title: string; accent: string; text: string; cta: string; href: string; photos: Photo[] }[] = [
  {
    title: offer.percent ? `Buy Any ${offer.minPrinters} Printers &` : "Printers for",
    accent: offer.percent ? `${offer.percent}% Off` : "Every Business",
    text: "Choose from our range of receipt and label printers for your business.",
    cta: "Explore printers",
    href: "/category/receipt-printer",
    photos: [
      { src: "/hero/receipt-printer.png", alt: "Receipt printer", width: 680, height: 605, className: `w-[39%] ${cutout}` },
      { src: "/hero/label-printer-cutout.png", alt: "Label printer", width: 524, height: 432, className: `w-[36%] ${cutout}` },
      { src: "/hero/rolls.png", alt: "Thermal paper rolls", width: 708, height: 757, className: `w-[23%] ${cutout}` },
    ],
  },
  {
    title: "Faster billing with",
    accent: "Smart POS",
    text: "Billing machines and barcode scanners that keep your queue moving.",
    cta: "Shop POS machines",
    href: "/category/pos-billing-machine",
    // Widths follow the two photos' aspect ratios, so both cards end up the same height.
    photos: [
      { src: "/hero/pos-duo.jpg", alt: "POS billing machines", width: 800, height: 604, className: `w-[64%] ${card}` },
      { src: "/hero/scanner.jpg", alt: "Barcode scanner", width: 538, height: 800, className: `w-[32%] ${card}` },
    ],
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
    <section className="relative overflow-hidden bg-gradient-to-l from-[#8db3f7] via-[#eaf2ff] to-[#f6f9ff]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="blob absolute -left-10 top-8 h-72 w-72 rounded-full bg-white/70" />
        <span className="blob absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#4f86f0]/25 [animation-delay:-7s]" />
      </div>
      <div className="relative mx-auto grid max-w-[1800px] items-center gap-6 px-6 py-10 lg:min-h-[560px] lg:grid-cols-[2fr_3fr] lg:px-32">
        <div key={`text-${active}`}>
          <h1 className="anim-rise text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-4xl min-[90rem]:text-5xl min-[106rem]:text-6xl">
            {slide.title}
            <br />
            {offer.percent > 0 && active === 0 && "Get "}
            <span className="text-brand">{slide.accent}</span>
          </h1>
          <p style={{ "--d": "120ms" } as React.CSSProperties} className="anim-rise mt-5 max-w-lg text-lg xl:text-2xl">{slide.text}</p>
          <Link href={slide.href} style={{ "--d": "240ms" } as React.CSSProperties} className="anim-rise sheen relative mt-8 inline-flex items-center overflow-hidden gap-2 rounded-full bg-brand px-8 py-4 font-bold text-white hover:bg-brand-dark">
            {slide.cta} <ArrowRight size={20} />
          </Link>
        </div>
        <div key={active} className="flex items-end justify-center gap-[2%]">
          {slide.photos.map(({ className, ...p }, i) => (
            <Image key={p.src} {...p} className={`anim-photo ${className}`} style={{ "--d": `${i * 150}ms` } as React.CSSProperties} alt={p.alt} loading="eager" sizes="(min-width: 1024px) 40vw, 65vw" />
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button key={s.href} onClick={() => setActive(i)} aria-label={`Show slide ${i + 1}`} className={`relative h-2 overflow-hidden rounded-full bg-slate-400 transition-all duration-300 ${i === active ? "w-10" : "w-2"}`}>
            {i === active && <span key={active} className="dot-fill absolute inset-0 bg-slate-800" />}
          </button>
        ))}
      </div>
    </section>
  );
}
