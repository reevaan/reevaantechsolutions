import Image from "next/image";

export default function ProductImage({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return <Image src={src} alt={alt} width={800} height={800} sizes={sizes} className="h-full w-full object-contain" />;
}
