import Image from "next/image";
import { origin } from "@/lib/content";
import { photos, type Photo } from "@/lib/photos";

function Shot({ photo }: { photo: Photo }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mist">
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 20rem, 50vw" className="object-cover" />
    </div>
  );
}

function Block({ className, value, unit }: { className: string; value: string; unit: string }) {
  return (
    <div className={`flex aspect-[4/5] flex-col justify-end rounded-3xl p-5 sm:p-7 ${className}`} aria-hidden="true">
      <p className="text-[clamp(3.75rem,8vw,7rem)] font-bold leading-[0.85] tracking-[-0.05em] tabular-nums">{value}</p>
      <p className="mt-2 text-xl font-semibold sm:text-2xl">{unit}</p>
    </div>
  );
}

const steps = [
  {
    title: "Picked by hand",
    text: `Ripe cherries are picked in ${origin.village} and bought fresh from ${origin.producer}.`,
    visual: <Shot photo={photos.basket} />,
  },
  {
    title: "Fermented for 42 hours",
    text: "We take off the skin and pulp, then leave the coffee to ferment in tanks before washing it clean.",
    visual: <Block className="bg-basket text-white" value="42" unit="hours in the tank" />,
  },
  {
    title: "Dried in the sun",
    text: "After washing, it dries on the yard for about 12 days.",
    visual: <Shot photo={photos.drying} />,
  },
  {
    title: "Rested in its parchment",
    text: "At 11.5% moisture it goes into storage with its papery skin still on. We hull and grade it when you order.",
    visual: <Block className="bg-sari text-roast" value="11.5" unit="percent moisture" />,
  },
];

export function Process() {
  return (
    <ol className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
      {steps.map((step) => (
        <li key={step.title}>
          {step.visual}
          <h3 className="mt-5 text-xl leading-tight sm:text-2xl">{step.title}</h3>
          <p className="mt-2 text-soft">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
