import { Display } from "@/components/Display";
import { InView } from "@/components/InView";
import { Button, Eyebrow } from "@/components/Type";

export default function NotFound() {
  return (
    <main id="main">
      <InView as="section" className="mx-auto flex min-h-[72svh] max-w-[1600px] flex-col justify-center px-5 py-32 sm:px-8 lg:px-12">
        <div className="fade-up">
          <Eyebrow className="text-forest">404</Eyebrow>
        </div>
        <Display
          as="h1"
          lines={["This page", "went cold."]}
          className="mt-7 text-[clamp(3rem,8vw,7rem)] text-forest"
        />
        <p className="lede fade-up mt-8 max-w-md text-muted" style={{ "--d": "240ms" } as React.CSSProperties}>
          The link may be an old one. The coffee is still where you left it.
        </p>
        <div className="fade-up mt-11 flex flex-col gap-3 sm:flex-row" style={{ "--d": "320ms" } as React.CSSProperties}>
          <Button href="/our-coffee">Our coffee</Button>
          <Button href="/" tone="outline">
            Home
          </Button>
        </div>
      </InView>
    </main>
  );
}
