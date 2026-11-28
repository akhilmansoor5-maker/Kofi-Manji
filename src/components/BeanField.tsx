export function BeanField({ tone = "ink" }: { tone?: "ink" | "light" }) {
  const soft = tone === "light" ? "text-sand/25" : "text-clay/[0.13]";
  const faint = tone === "light" ? "text-cream/12" : "text-forest/[0.08]";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Bean className={`absolute -left-16 top-10 w-44 -rotate-12 sm:w-72 ${soft}`} />
      <Bean className={`absolute -right-10 top-24 w-32 rotate-[24deg] sm:w-52 ${faint}`} />
      <Bean className={`absolute bottom-6 left-[18%] w-24 -rotate-6 sm:w-36 ${soft}`} />
      <Bean className={`absolute -bottom-8 right-[12%] w-48 rotate-[14deg] sm:w-64 ${faint}`} />
    </div>
  );
}

export function Bean({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 120" className={className} fill="currentColor">
      <path d="M40 4c16 0 30 18 30 42 0 28-12 58-22 70-2 2-6 2-8 0C26 104 10 74 10 46 10 22 24 4 40 4z" />
      <path
        d="M40 14c-2 14-2 30 0 46 2 16 2 32 0 46"
        fill="none"
        stroke="#f1e9d6"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
