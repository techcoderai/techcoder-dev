import Image from "next/image";
import { cn } from "@/lib/utils";
import { CATEGORIES, type BlogCategory } from "@/lib/categories";

export default function ArticleArtwork({
  category,
  className,
}: {
  category: BlogCategory;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("article-artwork", className)}>
      <div className="article-artwork-grid absolute inset-0" />
      <div className="article-artwork-glow absolute -right-1/4 -top-1/2 aspect-square w-3/4 rounded-full" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={cn(
            "article-artwork-ring relative flex h-32 w-32 flex-col items-center justify-center rounded-full sm:h-40 sm:w-40",
            CATEGORIES[category].accent
          )}
        >
          <Image
            src="/favicon.svg"
            alt="placeholder-image"
            width={72}
            height={72}
            className="h-16 w-16 object-contain sm:h-20 sm:w-20"
          />
          {/* <span className="font-heading text-[10px] font-bold tracking-tight text-tc-text-muted sm:text-xs">
            TechCoder
          </span> */}
        </div>
      </div>
    </div>
  );
}
