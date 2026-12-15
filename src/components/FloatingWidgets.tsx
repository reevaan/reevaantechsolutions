import Link from "next/link";
import { store } from "@/lib/config";

export default function FloatingWidgets() {
  const href = store.whatsapp ? `https://wa.me/${store.whatsapp}` : "/contact";
  return (
    <>
      <div className="fixed bottom-6 left-4 z-30 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm shadow-lg">
        <svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true">
          <path fill="#f93" d="M0 0h24v5.33H0z" />
          <path fill="#fff" d="M0 5.33h24v5.34H0z" />
          <path fill="#138808" d="M0 10.67h24V16H0z" />
          <circle cx="12" cy="8" r="2.1" fill="none" stroke="#008" strokeWidth=".8" />
        </svg>
        INR
      </div>
      <Link href={href} target={store.whatsapp ? "_blank" : undefined} aria-label="Chat with us on WhatsApp" className="fixed bottom-4 right-4 z-30 flex items-center gap-3">
        <span className="hidden rounded-lg bg-white px-4 py-2 text-sm shadow-lg sm:block">Chat with us</span>
        <span className="anim-pulse rounded-2xl bg-[#25d366] p-3.5 shadow-lg">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z" />
            <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2.3-1-1 1c-1.2-.4-2.3-1.5-2.7-2.7l1-1-1-2.3z" />
          </svg>
        </span>
      </Link>
    </>
  );
}
