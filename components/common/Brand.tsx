import Image from "next/image";

type BrandProps = {
  src: string;
  alt: string;
  linkTo: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  preload?: boolean;
};

export default function Brand({
  src,
  alt,
  linkTo,
  className,
  imageClassName = "w-[150px] lg:w-[200px]",
  sizes,
  preload = false,
}: BrandProps) {
  return (
    <a href={linkTo} className={className ?? "inline-block"}>
      <Image
        src={src}
        alt={alt}
        width={270}
        height={90}
        sizes={sizes?.replace(/\s+/g, " ").trim()}
        preload={preload}
        className={`h-auto object-contain ${imageClassName}`}
      />
    </a>
  );
}
