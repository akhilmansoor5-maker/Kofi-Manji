import Image from "next/image";
import { cn } from "@/lib/cn";

type Props = {
  src: string;
  alt: string;
  /** Tailwind aspect utility, e.g. "aspect-[4/5]". */
  ratio?: string;
  sizes?: string;
  className?: string;
  /** Colour the reveal curtain lifts away to. Match the section background. */
  mask?: string;
  preload?: boolean;
  position?: string;
};

export function Figure({
  src,
  alt,
  ratio = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 45vw, 100vw",
  className,
  mask,
  preload = false,
  position = "object-center",
}: Props) {
  return (
    <div
      className={cn("img-mask relative overflow-hidden bg-sand/60", ratio, className)}
      style={mask ? ({ "--mask": mask } as React.CSSProperties) : undefined}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className={cn("object-cover", position)}
      />
    </div>
  );
}
