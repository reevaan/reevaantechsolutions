import Image from "next/image";

// Cut points between the letters R | e | e | √ | a | a | N, as a share of the logo's width.
const cuts = [0, 0.146, 0.269, 0.397, 0.541, 0.675, 0.82, 1];

// The logo is a single image, so the "staggered text reveal" stacks one copy per letter,
// each clipped to its own slice, and lets the slices rise in one after another.
export default function AnimatedLogo({ className = "" }: { className?: string }) {
  const props = { src: "/reevaan-logo.png", width: 332, height: 96, loading: "eager" as const };
  return (
    <span className={`relative inline-block ${className}`}>
      {/* Invisible full copy: gives the wrapper its size and the accessible name. */}
      <Image {...props} alt="ReeVaaN Tech Solutions" className="h-full w-auto opacity-0" />
      {cuts.slice(0, -1).map((from, i) => (
        <Image
          key={from}
          {...props}
          alt=""
          aria-hidden
          className="logo-letter absolute inset-0 h-full w-full"
          style={{ clipPath: `inset(0 ${(1 - cuts[i + 1]) * 100}% 0 ${from * 100}%)`, "--d": `${150 + i * 110}ms` } as React.CSSProperties}
        />
      ))}
    </span>
  );
}
