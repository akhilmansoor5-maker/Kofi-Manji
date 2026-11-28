import { cn } from "@/lib/cn";

export function Marquee({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  const run = [...items, ...items, ...items, ...items];
  return (
    <div className={cn("overflow-hidden py-5", className)} aria-hidden="true">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {run.map((item, index) => (
              <span key={`${copy}-${item}-${index}`} className="flex items-center">
                <span className="label whitespace-nowrap px-7">{item}</span>
                <span className="h-1 w-1 rounded-full bg-current opacity-50" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
