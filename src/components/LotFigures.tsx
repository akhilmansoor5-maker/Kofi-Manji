import { InView } from "@/components/InView";
import { origin } from "@/lib/content";

const figures = [
  { value: "1,400 m", label: "Elevation" },
  { value: origin.fermentHours.replace(" hours", " h"), label: "Ferment" },
  { value: "12 days", label: "Sun-dried" },
  { value: origin.moisture, label: "Moisture" },
] as const;

export function LotFigures({ tone = "cream" }: { tone?: "cream" | "ink" }) {
  const dark = tone === "ink";

  return (
    <InView
      as="section"
      aria-label="The lot"
      className={dark ? "bg-ink text-cream" : "border-y border-ink/10 bg-paper text-ink"}
    >
      <div className="mx-auto grid max-w-[1600px] sm:grid-cols-2 lg:grid-cols-4">
        {figures.map((figure, index) => (
          <div
            key={figure.label}
            className={`fade-up border-ink/10 px-5 py-10 sm:px-8 sm:py-12 lg:px-10 ${
              dark ? "border-cream/10" : ""
            } ${index > 0 ? "border-t sm:border-t-0 sm:border-l" : ""} ${
              index === 2 ? "sm:border-t lg:border-t-0" : ""
            }`}
            style={{ ["--d" as string]: `${index * 90}ms` }}
          >
            <p className={`label ${dark ? "text-sand" : "text-clay"}`}>{figure.label}</p>
            <p className="mt-4 font-sans text-[clamp(2.4rem,5vw,3.6rem)] font-medium leading-none tracking-tight tabular-nums">
              {figure.value}
            </p>
          </div>
        ))}
      </div>
    </InView>
  );
}
