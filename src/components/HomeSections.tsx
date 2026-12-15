import {
  Apple, CakeSlice, CookingPot, Coffee, Hamburger, Headset, IceCreamBowl, Minus, Plus,
  ShoppingCart, Smile, Store, Ticket, UserRound, Utensils,
} from "lucide-react";
import Reveal from "./Reveal";

const reasons = [
  { icon: Headset, title: "7 Days Support", text: "Our team is ready to help you every day, 9 AM to 9 PM." },
  { icon: Smile, title: "3 Year Warranty", text: "All our products come with a three year warranty." },
  { icon: UserRound, title: "Happy Customers", text: "Your satisfaction is our priority." },
];

const applications = [
  { icon: Utensils, label: "Restaurant", tone: "bg-amber-100 text-amber-700" },
  { icon: Coffee, label: "Cafe", tone: "bg-rose-100 text-rose-600" },
  { icon: Hamburger, label: "Fast Food Corner", tone: "bg-red-100 text-red-600" },
  { icon: IceCreamBowl, label: "Ice Cream Center", tone: "bg-pink-100 text-pink-600" },
  { icon: CakeSlice, label: "Sweet Shop", tone: "bg-fuchsia-100 text-fuchsia-600" },
  { icon: Store, label: "Retail Store", tone: "bg-indigo-100 text-indigo-600" },
  { icon: Apple, label: "Grocery Store", tone: "bg-lime-100 text-lime-700" },
  { icon: ShoppingCart, label: "Super Market", tone: "bg-violet-100 text-violet-600" },
  { icon: Ticket, label: "Ticketing", tone: "bg-sky-100 text-sky-700" },
  { icon: CookingPot, label: "Cloud Kitchen", tone: "bg-orange-100 text-orange-600" },
];

const faqs = [
  { title: "Quality Assurance", text: "We choose dependable hardware built for daily billing and labelling work, and back it with a warranty." },
  { title: "Competitive Pricing", text: "Fair, clearly listed prices, with extra savings when you buy more than one printer." },
  { title: "Comprehensive Product Portfolio", text: "Label and receipt printers, barcode scanners, POS billing machines and thermal rolls, all in one place." },
  { title: "After-Sales Support", text: "Help with setup, drivers and troubleshooting after your order arrives." },
];

export function WhyUs() {
  return (
    <section>
      <h2 className="mb-6 text-center text-2xl font-bold">Why Choose Us</h2>
      <div className="grid gap-5 sm:grid-cols-3">
        {reasons.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 120} className="h-full">
          <div className="h-full rounded-xl border border-slate-200 p-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-light">
              <Icon size={28} />
            </span>
            <h3 className="mt-3 text-lg font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{text}</p>
          </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Applications() {
  return (
    <section>
      <h2 className="mb-5 text-2xl font-bold">Wide Range of Application</h2>
      {/* 1px gaps over a grey background draw the dividing lines */}
      <Reveal><ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 lg:grid-cols-5">
        {applications.map(({ icon: Icon, label, tone }) => (
          <li key={label} className="group flex items-center gap-3 bg-white p-4 text-sm font-semibold transition-colors hover:bg-brand-light/50 sm:p-5">
            <span className={`flex h-14 transition duration-300 group-hover:scale-110 group-hover:rotate-6 w-14 shrink-0 items-center justify-center rounded-full ${tone}`}>
              <Icon size={30} strokeWidth={1.6} />
            </span>
            {label}
          </li>
        ))}
      </ul></Reveal>
    </section>
  );
}

export function WhyChoose() {
  return (
    <section className="mx-auto max-w-4xl">
      <h2 className="text-center text-3xl font-bold sm:text-4xl">Why Choose Us?</h2>
      <p className="mx-auto mb-6 mt-4 max-w-3xl text-center text-sm leading-relaxed">
        Our commitment to quality and service sets us apart, making us a reliable choice for businesses looking for efficient tools for their retail operations.
      </p>
      <Reveal className="space-y-4">
        {faqs.map((f) => (
          <details key={f.title} className="faq group rounded-xl bg-white shadow-[0_1px_8px_rgb(0_0_0/0.1)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 pl-6 pr-4 font-semibold [&::-webkit-details-marker]:hidden">
              {f.title}
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white">
                <Plus size={18} className="group-open:hidden" />
                <Minus size={18} className="hidden group-open:block" />
              </span>
            </summary>
            <p className="px-6 pb-5 text-sm text-slate-600">{f.text}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
