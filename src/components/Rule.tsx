import { cn } from "@/lib/cn";

/** The woven border from the packaging, used as a section rule. */
export function TextileRule({ className }: { className?: string }) {
  return <div className={cn("rule-textile w-full", className)} role="presentation" />;
}
