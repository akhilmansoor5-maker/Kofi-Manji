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
      className={`relative flex items-end overflow-hidden bg-ink text-cream ${compact ? "min-h-[46svh] sm:min-h-[52vh]" : "min-h-[62svh] sm:min-h-[68vh]"}`}
    >
      <Image src={src} alt={alt} fill preload sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,20,16,0.72)_0%,rgba(28,20,16,0.2)_40%,rgba(28,20,16,0.82)_100%)]" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-36 lg:px-12 lg:pb-16">
        <p className="label text-sand">{eyebrow}</p>
        <h1 className="display mt-4 max-w-[14ch] text-[clamp(2.35rem,10vw,5.4rem)] sm:mt-5 sm:max-w-[16ch]">{title}</h1>
        {lede ? <p className="mt-5 max-w-xl text-base leading-relaxed text-sand sm:mt-6 sm:text-lg">{lede}</p> : null}
      </div>
    </header>
  );
}
