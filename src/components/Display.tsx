import { cn } from "@/lib/cn";

type Props = {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  /** Milliseconds between each line arriving. */
  stagger?: number;
};

/**
 * Headline whose lines rise out of their own mask. Each line is a real text
 * node, so the heading still reads as one string to assistive tech.
 */
export function Display({ lines, className, as = "h2", stagger = 90 }: Props) {
  const Tag = as;
  return (
    <Tag className={cn("display", className)}>
      {lines.map((line, index) => (
        <span key={line} className="line-mask">
          <span style={{ "--d": `${index * stagger}ms` } as React.CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
