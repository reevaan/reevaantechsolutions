import Reveal from "./Reveal";
import Link from "next/link";
import { computerCategories, posCategories } from "@/lib/products";
import { store } from "@/lib/config";

export default function Footer() {
  const links = [
    ["Contact Us", "/contact"],
    ["Drivers", "/drivers"],
    ["Demo", "/demo"],
    ["My Orders", "/account"],
    ["Privacy Policy", "/privacy-policy"],
    ["Photo Credits", "/credits"],
  ];
  return (
    <footer className="mt-16 bg-slate-900 pb-24 text-sm text-slate-300">
      <Reveal className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-4">
        <div>
          <p className="text-lg font-bold text-white">{store.name}</p>
          <p className="mt-2">Printers, scanners, billing machines, computer parts and supplies for your business.</p>
        </div>
        <div>
          <p className="mb-2 font-bold text-white">Shop</p>
          {posCategories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="block py-1 transition duration-200 hover:translate-x-1 hover:text-white">{c.name}</Link>
          ))}
        </div>
        <div>
          <p className="mb-2 font-bold text-white">Computers</p>
          {computerCategories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="block py-1 transition duration-200 hover:translate-x-1 hover:text-white">{c.name}</Link>
          ))}
        </div>
        <div>
          <p className="mb-2 font-bold text-white">Help</p>
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="block py-1 transition duration-200 hover:translate-x-1 hover:text-white">{label}</Link>
          ))}
        </div>
      </Reveal>
      <p className="border-t border-slate-800 py-4 text-center">© {store.name}</p>
    </footer>
  );
}
