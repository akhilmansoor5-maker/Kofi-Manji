import Image from "next/image";
import { cn } from "@/lib/cn";

export function Logo({
  className,
  eager = false,
  tone = "ink",
}: {
  className?: string;
  eager?: boolean;
  /** "light" is the sand wordmark, for photographs and the dark bar. */
  tone?: "ink" | "light";
}) {
  return (
    <Image
      src={tone === "light" ? "/images/logo-clay.png" : "/images/logo-cream.png"}
      alt="Kofi Manji"
      width={898}
      height={588}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={cn("h-12 w-auto sm:h-14", className)}
    />
  );
}
