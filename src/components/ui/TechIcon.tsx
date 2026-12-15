import { displayColor, getIcon } from "@/lib/icons";

/** Brand glyph from simple-icons, or a monogram for brands it doesn't ship (prefix "#"). */
export function TechIcon({ slug, size = 28, className }: { slug: string; size?: number; className?: string }) {
  if (slug.startsWith("#")) {
    const txt = slug.slice(1);
    return (
      <span className={`grid place-items-center font-mono font-bold text-violet ${className ?? ""}`} style={{ width: size, height: size, fontSize: size * (txt.length > 2 ? 0.42 : 0.55) }}>
        {txt}
      </span>
    );
  }
  const icon = getIcon(slug);
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden fill={displayColor(icon.hex)}>
      <path d={icon.path} />
    </svg>
  );
}
