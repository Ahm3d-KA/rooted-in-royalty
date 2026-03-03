const steps = [
  {
    step: "01",
    title: "Upload a photo",
    description:
      "Take or upload a clear photo of your scalp or hairline. No special equipment needed — your phone camera is sufficient.",
  },
  {
    step: "02",
    title: "Complete the assessment",
    description:
      "Answer a short set of clinically informed questions about your hair history, lifestyle, and symptoms.",
  },
  {
    step: "03",
    title: "Receive your guidance",
    description:
      "Get a personalised summary of potential conditions and clear next steps — whether that's home care or specialist referral.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-muted/40 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-16 max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            How it works
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            From photo to clarity in minutes
          </h2>
          <p className="mt-4 text-muted-foreground">
            A straightforward three-step process designed to give you meaningful
            insight without a clinic visit.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-8 sm:grid-cols-3">
          {/* Connector line — desktop only */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px bg-border sm:block"
          />

          {steps.map(({ step, title, description }) => (
            <div key={step} className="relative flex flex-col gap-4">
              {/* Step number bubble */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background text-sm font-bold text-primary">
                {step}
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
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
