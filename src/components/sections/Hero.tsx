import { Button } from "@/components/ui";

export function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-6 py-16 text-center sm:py-24">
      {/* Background gradient blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[600px] w-[600px] rounded-full bg-primary/8 blur-[120px]" />
      </div>

      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-8">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          For young Black men in the UK
        </span>

        {/* Headline */}
        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-7xl">
          Know your hair.{" "}
          <span className="text-primary">Own your crown.</span>
        </h1>

        {/* Subtext */}
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Learn to braid, understand your hair type, and build a care routine
          that actually works — all in one place, built for you.
        </p>

        {/* CTAs */}
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href="#upload" size="lg" className="w-full sm:w-auto sm:min-w-45">
            Get Started
          </Button>
          <Button href="#quiz" size="lg" variant="secondary" className="w-full sm:w-auto sm:min-w-45">
            Take the Quiz
          </Button>
        </div>

        {/* Trust note */}
        <p className="text-xs text-muted-foreground">
          Free to use &middot; No account required &middot; Made in the UK
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="h-5 w-5 text-muted-foreground"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
