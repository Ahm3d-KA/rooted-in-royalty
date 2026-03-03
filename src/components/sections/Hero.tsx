import { Button } from "@/components/ui";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 py-24 text-center">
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
          Built for Black men in the UK
        </span>

        {/* Headline */}
        <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Your hair health,{" "}
          <span className="text-primary">understood.</span>
        </h1>

        {/* Subtext */}
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          A clinical assessment tool designed specifically for Black men
          navigating hair loss and alopecia — providing clarity, not guesswork.
        </p>

        {/* CTAs */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg" className="min-w-[180px]">
            Assess My Hair
          </Button>
          <Button size="lg" variant="secondary" className="min-w-[180px]">
            Take the Quiz
          </Button>
        </div>

        {/* Trust note */}
        <p className="text-xs text-muted-foreground">
          No account required &middot; Your data stays private &middot; Clinically informed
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
