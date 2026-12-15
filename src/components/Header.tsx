"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Menu, Mic, Search, ShoppingCart, UserRound, X } from "lucide-react";
import AnimatedLogo from "./AnimatedLogo";
import { useCart } from "@/lib/cart";
import { categories, computerCategories, getProduct, posCategories } from "@/lib/products";

const linkClass = "relative py-3 lg:py-5 hover:text-brand after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100 lg:after:bottom-3";

function NavDropdown({ label, links }: { label: string; links: { href: string; label: string }[] }) {
  return (
    <div className="group relative">
      {/* Stop the click here so tapping the label does not close the mobile menu. */}
      <button onClick={(e) => e.stopPropagation()} className={`${linkClass} flex items-center gap-1 font-bold uppercase`}>
        {label} <ChevronDown size={14} />
      </button>
      <div className="anim-drop z-20 hidden flex-col rounded-lg bg-white pl-4 group-focus-within:flex group-hover:flex lg:absolute lg:top-full lg:w-56 lg:p-3 lg:shadow-xl">
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={(e) => e.currentTarget.blur()} className="py-2 hover:text-brand">
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

type Recognition = {
  lang: string;
  onresult: (e: { results: { transcript: string }[][] }) => void;
  onerror: () => void;
  start: () => void;
};

export default function Header() {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState("");
  const count = useCart().filter((i) => getProduct(i.slug)).reduce((s, i) => s + i.qty, 0);

  const search = (q: string) => {
    const params = new URLSearchParams({ q: q.trim() });
    if (category) params.set("category", category);
    router.push(`/search?${params}`);
  };

  const listen = () => {
    const w = window as unknown as Record<string, new () => Recognition>;
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) return input.current?.focus();
    const rec = new Ctor();
    rec.lang = "en-IN";
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setQuery(text);
      search(text);
    };
    rec.onerror = () => input.current?.focus();
    rec.start();
  };

  const links = [
    { href: "/", label: "Home" },
    ...posCategories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })),
  ];

  return (
    <header>
      <div className="bg-gradient-to-l from-[#8db3f7] via-[#eaf2ff] to-[#f6f9ff]">
        <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-3 px-4 py-4 lg:px-16">
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
          <Link href="/">
            <AnimatedLogo className="h-12 transition duration-300 hover:scale-105 lg:h-16" />
          </Link>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              search(query);
            }}
            className="order-last flex h-12 w-full items-stretch rounded-sm bg-white focus-within:ring-2 focus-within:ring-brand lg:order-none lg:w-[46%]"
          >
            <div className="relative flex shrink-0 border-r border-slate-200">
              <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Search category" className="w-32 cursor-pointer appearance-none truncate bg-transparent pl-3 pr-8 text-sm text-slate-600 outline-none sm:w-48 sm:pl-4">
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
            </div>
            <input ref={input} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for products" aria-label="Search products" className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:italic sm:px-4" />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="px-1 text-slate-400 hover:text-slate-700">
                <X size={16} />
              </button>
            )}
            <button type="button" onClick={listen} aria-label="Voice search" className="px-2 text-slate-500 hover:text-brand">
              <Mic size={18} />
            </button>
            <button type="submit" aria-label="Search" className="pl-2 pr-4 hover:text-brand">
              <Search size={20} strokeWidth={2.8} />
            </button>
          </form>
          <div className="flex items-center gap-5 text-slate-600">
            <Link href="/account" aria-label="My orders">
              <UserRound />
            </Link>
            <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative">
              <ShoppingCart />
              {count > 0 && <span key={count} className="anim-bump absolute -right-2.5 -top-2 min-w-5 rounded-full bg-brand px-1 text-center text-xs font-bold leading-5 text-white">{count}</span>}
            </Link>
          </div>
        </div>
      </div>
      <nav className="border-b border-slate-200 bg-white">
        <div onClick={() => setOpen(false)} className={`${open ? "flex" : "hidden"} mx-auto max-w-[1800px] flex-col px-4 text-[13px] font-bold uppercase lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:justify-center lg:gap-x-4 lg:px-4 min-[90rem]:gap-x-6 min-[100rem]:gap-x-10 min-[100rem]:px-16`}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </Link>
          ))}
          <NavDropdown
            label="Computers"
            links={[{ href: "/computers", label: "All computer parts" }, ...computerCategories.map((c) => ({ href: `/category/${c.slug}`, label: c.name }))]}
          />
          <Link href="/contact" className={linkClass}>
            Contact Us
          </Link>
          <NavDropdown label="Drivers & Demo" links={[{ href: "/drivers", label: "Drivers" }, { href: "/demo", label: "Demo" }]} />
          <Link href="/privacy-policy" className={linkClass}>
            Privacy Policy
          </Link>
        </div>
      </nav>
    </header>
  );
}
