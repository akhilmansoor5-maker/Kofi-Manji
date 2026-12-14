import Image from "next/image";
import { InView } from "@/components/InView";

export function PhotoBreak({
  src,
  alt,
  caption,
  tall = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  tall?: boolean;
}) {
  return (
    <InView
      as="figure"
      className={`relative overflow-hidden bg-ink ${tall ? "min-h-[70svh] sm:min-h-[80vh]" : "min-h-[48svh] sm:min-h-[58vh]"}`}
    >
      <div className="img-mask absolute inset-0">
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      </div>
      {caption ? (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/75 to-transparent px-5 pb-8 pt-16 sm:px-8 lg:px-12">
          <p className="fade-up label max-w-xl text-sand">{caption}</p>
        </figcaption>
      ) : null}
    </InView>
  );
}
