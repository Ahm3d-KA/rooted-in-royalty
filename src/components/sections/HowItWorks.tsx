const steps = [
  {
    step: "01",
    title: "Upload a photo",
    description:
      "Take or upload a clear photo of your hair. Natural lighting works best — your phone camera is all you need.",
  },
  {
    step: "02",
    title: "Answer five questions",
    description:
      "Quick questions about how your hair behaves, what you struggle with, and the style you're working towards.",
  },
  {
    step: "03",
    title: "Get your hair profile",
    description:
      "Receive your hair type, porosity, a personalised weekly routine, and product recommendations — all in one place.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-muted/40 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-12 max-w-xl sm:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            How it works
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            From photo to hair guide in minutes
          </h2>
          <p className="mt-4 text-muted-foreground">
            Three steps. No account. No fluff — just straight answers about your hair.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-6 sm:grid-cols-3 sm:gap-8">
          {/* Connector line — desktop only */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px bg-border sm:block"
          />

          {steps.map(({ step, title, description }) => (
            <div key={step} className="relative flex flex-row gap-4 sm:flex-col sm:gap-4">
              {/* Step number bubble */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background text-sm font-bold text-primary">
                {step}
              </div>

              <div>
                <h3 className="mb-1 text-base font-semibold text-foreground sm:mb-2 sm:text-lg">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
