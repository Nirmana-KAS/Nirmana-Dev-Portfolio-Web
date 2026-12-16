import Image, { type StaticImageData } from "next/image";

/**
 * A transparent cut-out photo with a coloured rim light.
 * The rim is the photo's own silhouette (CSS mask) filled with the brand
 * gradient, offset and blurred behind the subject, so it hugs the outline.
 */
export function CutoutPhoto({
  src,
  alt,
  priority,
  sizes,
  className,
  rim = true,
}: {
  src: StaticImageData;
  alt: string;
  priority?: boolean;
  sizes: string;
  className?: string;
  rim?: boolean;
}) {
  const mask = {
    WebkitMaskImage: `url(${src.src})`,
    maskImage: `url(${src.src})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "bottom center",
    maskPosition: "bottom center",
  } as const;

  return (
    <div className={`relative ${className ?? ""}`} style={{ aspectRatio: `${src.width} / ${src.height}` }}>
      {rim && (
        <>
          <div aria-hidden className="absolute inset-0 -translate-x-[3px] -translate-y-[1px] bg-gradient-to-b from-violet via-blue to-cyan opacity-45 blur-[7px]" style={mask} />
          <div aria-hidden className="absolute inset-0 translate-x-[3px] bg-gradient-to-t from-cyan/70 to-transparent opacity-35 blur-[6px]" style={mask} />
        </>
      )}
      <Image src={src} alt={alt} priority={priority} sizes={sizes} placeholder="blur" className="relative h-full w-full object-contain object-bottom" />
      {/* cool grade + bottom fade baked over the photo, clipped to the silhouette */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(167,139,250,.10),rgba(34,211,238,.06)_45%,rgba(5,6,10,.55)_88%,#05060a)] mix-blend-normal" style={mask} />
    </div>
  );
}
