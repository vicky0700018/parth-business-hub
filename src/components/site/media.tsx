import { useEffect, useRef, useState } from "react";
import { Zap } from "lucide-react";
import farmDp from "@/assets/farm-dp.asset.json";
import fieldwork from "@/assets/fieldwork.asset.json";
import hero from "@/assets/hero.asset.json";
import project from "@/assets/project.asset.json";
import store from "@/assets/store.asset.json";
import substation from "@/assets/substation.asset.json";
import transformer from "@/assets/transformer.asset.json";
import { cn } from "@/lib/utils";

export const IMG = {
  hero: hero.url,
  transformer: transformer.url,
  farmDp: farmDp.url,
  fieldwork: fieldwork.url,
  substation: substation.url,
  project: project.url,
  store: store.url,
} as const;

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10 shrink-0", className)} aria-hidden>
      <rect width="64" height="64" rx="15" fill="var(--navy-deep)" />
      <rect width="64" height="64" rx="15" fill="var(--primary)" opacity="0.45" />
      <path d="M36 8 16 36h13l-3 20 22-30H34z" fill="var(--orange)" />
    </svg>
  );
}

/** Image with a loading shimmer and a branded fallback, so a failed image never leaves a broken icon. */
export function SmartImage({
  src, alt, className, priority = false, width = 1472, height = 1104,
}: { src: string; alt: string; className?: string; priority?: boolean; width?: number; height?: number }) {
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setState(img.naturalWidth > 0 ? "ok" : "error");
  }, []);
  return (
    <div className={cn("relative overflow-hidden bg-navy-deep", className)}>
      {state !== "ok" ? (
        <div className={cn("absolute inset-0 grid place-items-center bg-gradient-navy text-navy-foreground/70", state === "loading" && "animate-pulse")}>
          {state === "error" ? (
            <div className="px-4 text-center">
              <Zap className="mx-auto size-8 text-orange" />
              <p className="mt-2 text-xs">{alt}</p>
            </div>
          ) : null}
        </div>
      ) : null}
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onLoad={() => setState("ok")}
        onError={() => setState("error")}
        className={cn("size-full object-cover transition-opacity duration-500", state === "ok" ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
}
