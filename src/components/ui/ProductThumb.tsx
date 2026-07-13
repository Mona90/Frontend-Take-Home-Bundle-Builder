import { useState } from "react";
import { cn } from "@/lib/cn";
import { ImageIcon } from "./icons";

interface ProductThumbProps {
  src?: string;
  alt: string;
  className?: string;
}

/**
 * Renders the product image, falling back to a neutral placeholder when the asset
 * is missing or fails to load. Keeps rendering data-driven while real photography
 * isn't available (swapping in a real image is a data change only).
 */
export function ProductThumb({ src, alt, className }: ProductThumbProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-slate-100 text-subtle",
          className
        )}
        aria-label={alt}
        role="img"
      >
        <ImageIcon width={22} height={22} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn("object-contain", className)}
    />
  );
}
