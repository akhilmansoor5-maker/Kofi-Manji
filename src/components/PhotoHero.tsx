import Image from "next/image";

export function PhotoHero({
  src,
  alt,
  eyebrow,
  title,
  lede,
  compact = false,
}: {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  lede?: string;
  compact?: boolean;
}) {
  return (
    <header
      className={`relative flex items-end overflow-hidden bg-ink text-cream ${
        compact ? "min-h-[52svh] sm:min-h-[58vh]" : "min-h-[68svh] sm:min-h-[78vh]"
      }`}
    >
      <Image src={src} alt={alt} fill preload sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,20,16,0.7)_0%,rgba(28,20,16,0.18)_38%,rgba(28,20,16,0.88)_100%)]" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-40 lg:px-12 lg:pb-20">
        <p className="label text-sand">{eyebrow}</p>
        <h1 className="display-xl mt-5 max-w-[13ch] text-[clamp(2.8rem,9vw,6rem)]">{title}</h1>
        {lede ? (
          <p className="mt-6 max-w-lg text-base leading-relaxed text-sand sm:mt-7 sm:text-lg">{lede}</p>
        ) : null}
      </div>
    </header>
  );
}
