import Image from "next/image";
import { cn } from "@/lib/cn";

export function Logo({
  className,
  eager = false,
  tone = "clay",
}: {
  className?: string;
  eager?: boolean;
  /** "white" is the reversed logo, for solid colour. */
  tone?: "clay" | "white";
}) {
  return (
    <Image
      src={tone === "white" ? "/images/logo-white.png" : "/images/logo-cream.png"}
      alt="Kofi Manji"
      width={898}
      height={588}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={cn("h-12 w-auto sm:h-14", className)}
    />
  );
}
