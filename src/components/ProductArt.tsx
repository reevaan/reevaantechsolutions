import Image from "next/image";
import type { ArtKind, Product } from "@/lib/products";
import { getCategory } from "@/lib/products";

const dark = "#1f2428";
const darker = "#111417";
const teal = "#159c8c";

const Brand = ({ x, y, fill = "#fff", size = 11 }: { x: number; y: number; fill?: string; size?: number }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="800" fill={fill}>
    Ree<tspan fill={teal} stroke={teal} strokeWidth="1.2">√</tspan>aaN
  </text>
);

const Bars = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g fill="#222">
    {Array.from({ length: Math.floor(w / 4) }, (_, i) => (
      <rect key={i} x={x + i * 4} y={y} width={i % 3 === 0 ? 3 : i % 2 ? 1 : 2} height={h} />
    ))}
  </g>
);

const Lines = ({ x, y, n }: { x: number; y: number; n: number }) => (
  <g fill="#9aa1a8">
    {Array.from({ length: n }, (_, i) => (
      <g key={i}>
        <rect x={x} y={y + i * 9} width={34 - (i % 3) * 6} height="3" rx="1.5" />
        <rect x={x + 48} y={y + i * 9} width="14" height="3" rx="1.5" />
      </g>
    ))}
  </g>
);

const art: Record<ArtKind, React.ReactNode> = {
  receipt: (
    <>
      <path d="M68 22h70l-4 76H72z" fill="#fff" stroke="#ddd" />
      <Lines x={80} y={36} n={6} />
      <path d="M40 92h126l8 92a8 8 0 01-8 8H40a8 8 0 01-8-8z" fill={dark} />
      <rect x="54" y="86" width="98" height="12" rx="3" fill={darker} />
      <circle cx="103" cy="140" r="10" fill={teal} />
      <Brand x={103} y={124} size={13} />
    </>
  ),
  label: (
    <>
      <path d="M62 62q38-40 76 0v20H62z" fill="#4a5157" />
      <rect x="34" y="72" width="132" height="104" rx="18" fill="#f4f4f1" stroke="#cfcfca" />
      <Brand x={100} y={106} fill={dark} size={15} />
      <circle cx="146" cy="90" r="5" fill={teal} />
      <path d="M52 124h96v70H52z" fill="#fff" stroke="#ddd" />
      <Lines x={62} y={132} n={3} />
      <Bars x={62} y={164} w={76} h={22} />
    </>
  ),
  scanner: (
    <>
      <path d="M46 54h92a20 20 0 0120 20v20a14 14 0 01-14 14h-32l14 66a10 10 0 01-10 12h-20a10 10 0 01-10-8l-12-70H58q-22-6-22-30 0-24 10-24z" fill={dark} />
      <rect x="36" y="62" width="14" height="36" rx="6" fill="#c0392b" />
      <rect x="78" y="112" width="10" height="28" rx="5" fill={teal} />
      <Brand x={104} y={86} size={13} />
    </>
  ),
  pos: (
    <>
      <path d="M86 130h28l10 34H76z" fill="#4a5157" />
      <rect x="28" y="34" width="144" height="102" rx="10" fill={dark} />
      <rect x="37" y="43" width="126" height="84" rx="4" fill="#e6f7f5" />
      {[0, 1, 2].map((c) =>
        [0, 1].map((r) => <rect key={`${c}${r}`} x={45 + c * 26} y={62 + r * 28} width="22" height="22" rx="4" fill={teal} opacity={0.35 + c * 0.2} />),
      )}
      <Lines x={126} y={62} n={5} />
      <Brand x={66} y={55} fill={dark} size={9} />
      <rect x="46" y="160" width="108" height="30" rx="8" fill={darker} />
    </>
  ),
  roll: (
    <>
      <path d="M52 56v96c0 12 18 21 40 21s40-9 40-21V56z" fill="#f7f7f5" stroke="#d5d5d0" />
      <ellipse cx="92" cy="56" rx="40" ry="20" fill="#fff" stroke="#d5d5d0" />
      <ellipse cx="92" cy="56" rx="13" ry="6.5" fill="#b08a5a" />
      <path d="M116 112v64c0 9 12 15 28 15s28-6 28-15v-64z" fill="#fff" stroke="#d5d5d0" />
      <ellipse cx="144" cy="112" rx="28" ry="14" fill="#fff" stroke="#d5d5d0" />
      <ellipse cx="144" cy="112" rx="9" ry="4.5" fill="#b08a5a" />
    </>
  ),
};

export function Art({ kind, className }: { kind: ArtKind; className?: string }) {
  return (
    <svg viewBox="0 0 200 210" className={className} aria-hidden="true">
      <ellipse cx="102" cy="194" rx="76" ry="9" fill="#000" opacity="0.08" />
      {art[kind]}
    </svg>
  );
}

export function ProductImage({ product }: { product: Product }) {
  if (product.image) {
    return <Image src={product.image} alt={product.name} width={600} height={600} className="h-full w-full object-contain" />;
  }
  return <Art kind={getCategory(product.category)!.art} className="h-full w-full" />;
}
