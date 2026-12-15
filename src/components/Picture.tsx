import { ImageIcon } from "lucide-react";
import { hasImage } from "../images";

/**
 * Responsive webp image from public/images (<name>.webp 1600 wide, <name>-800.webp), built by `npm run images`.
 * Until the file exists, a preview build (VITE_PREVIEW=1) shows a neutral placeholder that says what belongs there;
 * a production build shows nothing, so the public page never has empty photo boxes.
 */
export function Picture({
  name,
  alt,
  placeholder,
  sizes = "100vw",
  priority = false,
  className = "",
  aspect = "aspect-[4/3]",
}: {
  name: string;
  alt: string;
  placeholder: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  aspect?: string;
}) {
  const base = `/images/${name}`;
  if (!hasImage(`images/${name}.webp`)) {
    if (import.meta.env.VITE_PREVIEW !== "1") return null;
    return (
      <div
        className={`${aspect} flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-line bg-white p-6 text-center text-sm text-muted ${className}`}
      >
        <ImageIcon className="h-8 w-8" aria-hidden="true" />
        <span>{placeholder}</span>
      </div>
    );
  }
  return (
    <img
      src={`${base}.webp`}
      srcSet={`${base}-800.webp 800w, ${base}.webp 1600w`}
      sizes={sizes}
      alt={alt}
      width={1600}
      height={1200}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`${aspect} w-full rounded-3xl object-cover ${className}`}
    />
  );
}
