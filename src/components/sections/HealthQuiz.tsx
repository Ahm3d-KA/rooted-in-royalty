"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { useState } from "react";

type Option = { value: string; label: string; emoji: string };
type Question = { id: string; question: string; options: Option[] };
type Answers = Record<string, string>;
type PorosityKey = "low" | "high" | "normal" | "unsure";
type StruggleKey = "dryness" | "scalp" | "thinning" | "breakage";

const questions: Question[] = [
  {
    id: "porosity",
    question: "How does your hair react to water and products?",
    options: [
      { value: "low",    label: "Water sits on top — products just coat it (Low Porosity)", emoji: "💧" },
      { value: "high",   label: "Absorbs quickly but dries out fast (High Porosity)",       emoji: "🏜️" },
      { value: "normal", label: "Absorbs well and stays moisturised (Normal Porosity)",     emoji: "✅" },
      { value: "unsure", label: "No idea — it's just tightly coiled (Type 4)",              emoji: "🤔" },
    ],
  },
  {
    id: "struggle",
    question: "What is your biggest daily struggle?",
    options: [
      { value: "dryness",  label: "Constant dryness and brittleness",    emoji: "🌵" },
      { value: "scalp",    label: "Itchy, flaky scalp",                  emoji: "🔍" },
      { value: "thinning", label: "Thinning or receding hairline",       emoji: "⚠️" },
      { value: "breakage", label: "Breakage from tight styles",          emoji: "💔" },
    ],
  },
  {
    id: "goal",
    question: "What is your primary hair goal right now?",
    options: [
      { value: "grow",       label: "Grow it out safely",                      emoji: "🌱" },
      { value: "routine",    label: "Build a fast, daily moisture routine",     emoji: "🗓️" },
      { value: "protective", label: "Get a protective style (braids/twists)",  emoji: "🤝" },
      { value: "repair",     label: "Repair scalp damage and thinning",        emoji: "🛠️" },
    ],
  },
  {
    id: "wash",
    question: "What does your current wash routine look like?",
    options: [
      { value: "daily",   label: "Every day",              emoji: "🚿" },
      { value: "weekly",  label: "Once or twice a week",   emoji: "📅" },
      { value: "monthly", label: "Monthly",                emoji: "🗓️" },
      { value: "rarely",  label: "Rarely",                 emoji: "😅" },
    ],
  },
  {
    id: "style",
    question: "What style are you working towards?",
    options: [
      { value: "braids",   label: "Braids or cornrows",           emoji: "🤝" },
      { value: "locs",     label: "Locs or dreadlocks",           emoji: "🌿" },
      { value: "twistout", label: "Twist out or wash and go",     emoji: "💫" },
      { value: "growing",  label: "Just growing it out naturally", emoji: "🌱" },
    ],
  },
];

// ─── Results logic ─────────────────────────────────────────────────────────────

interface Results {
  hairPattern: string;
  porosity: { label: string; description: string };
  products: { name: string; why: string }[];
  routine: { step: string; detail: string }[];
  watchOut: { issue: string; tip: string }[];
}

function deriveResults(answers: Answers): Results {
  const porosity = (answers.porosity ?? "unsure") as PorosityKey;
  const struggle = (answers.struggle ?? "dryness") as StruggleKey;
  const wash     = answers.wash ?? "weekly";

  const hairPatternMap: Record<PorosityKey, string> = {
    low:    "Type 4A – 4B (Coily, tight curl pattern)",
    high:   "Type 4B – 4C (Kinky, z-shaped or tightly coiled)",
    normal: "Type 4A – 4B (Coily with balanced moisture retention)",
    unsure: "Type 4C (Tightly coiled, minimal curl definition)",
  };

  const porosityDescMap: Record<PorosityKey, { label: string; description: string }> = {
    low: {
      label: "Low Porosity",
      description: "Your cuticles are tightly closed — products sit on the surface rather than absorbing. You need heat (steam, warm water) to open the cuticle before applying products. Stick to lightweight, water-based formulas and avoid heavy butters that block absorption.",
    },
    high: {
      label: "High Porosity",
      description: "Your cuticles are open — moisture gets in fast but escapes just as fast. Your priority is sealing moisture in after every wash. Heavy butters and oils are your best friends. Monthly protein treatments will help fill the gaps in the cuticle and strengthen the strand.",
    },
    normal: {
      label: "Normal Porosity",
      description: "Your hair absorbs and holds moisture well — you've got the most flexible hair type. A consistent LOC (Liquid–Oil–Cream) routine will keep it healthy. Most products work well for you, but don't skip deep conditioning.",
    },
    unsure: {
      label: "Likely High Porosity (Type 4)",
      description: "Type 4 hair is naturally high porosity — the tightly coiled pattern means the cuticle has more gaps. Your focus should be moisture retention. Use the LOC method daily and seal with a heavy butter to lock hydration in for longer.",
    },
  };

  const productsMap: Record<PorosityKey, { name: string; why: string }[]> = {
    low: [
      { name: "SheaMoisture Manuka Honey Shampoo",         why: "Gentle clarifying — removes buildup without stripping natural oils" },
      { name: "Pure aloe vera gel",                        why: "Lightweight moisture that actually penetrates low porosity hair" },
      { name: "Jojoba oil",                                why: "Mimics scalp sebum and is light enough not to block the cuticle" },
      { name: "Heat cap or hooded dryer",                  why: "Opens the cuticle so deep conditioner can actually absorb" },
    ],
    high: [
      { name: "SheaMoisture Jamaican Black Castor Oil Masque", why: "Heavy-duty deep conditioner that restores moisture balance" },
      { name: "ApHogee Two-Step Protein Treatment",            why: "Rebuilds the strand structure — do this monthly" },
      { name: "Shea butter or mango butter",                   why: "Thick sealant that locks moisture into the open cuticle" },
      { name: "Castor oil",                                    why: "Heavy sealing oil that also promotes scalp circulation and growth" },
    ],
    normal: [
      { name: "Cantu Shea Butter Leave-In Conditioning Cream", why: "Balanced hydration without weighing down the curl" },
      { name: "Jojoba or argan oil",                           why: "Medium-weight oil for the LOC method" },
      { name: "SheaMoisture Curl Enhancing Smoothie",          why: "Defines the curl pattern and adds lasting moisture" },
      { name: "Sulfate-free shampoo",                          why: "Cleanses without stripping the natural oils your hair retains well" },
    ],
    unsure: [
      { name: "SheaMoisture Raw Shea Butter Conditioner", why: "Rich, heavy moisture designed for Type 4 coily hair" },
      { name: "Castor oil",                               why: "Seals moisture into the cuticle and strengthens the strand" },
      { name: "Water-based leave-in spray",               why: "First step of the LOC method — your daily hydration base" },
      { name: "Shea butter",                              why: "Final seal to keep moisture locked in for 2–3 days" },
    ],
  };

  const routineMap: Record<PorosityKey, { step: string; detail: string }[]> = {
    low: [
      { step: "Warm water rinse",          detail: "Always start with warm water — it opens the tight cuticle so products can penetrate before you apply anything." },
      { step: "Clarifying shampoo",        detail: "Use a gentle clarifying shampoo every 2–4 weeks to remove product buildup that low porosity hair collects quickly." },
      { step: "Apply leave-in while soaking wet", detail: "Don't towel dry first. Products absorb best when hair is fully wet — the water carries them in." },
      { step: "Seal with a light oil",     detail: "Use jojoba or grapeseed oil. Heavy butters will sit on top and block moisture from entering." },
      { step: "Deep condition with heat",  detail: "Apply conditioner and sit under a heat cap for 20–30 mins. The heat forces the cuticle open so it actually works." },
    ],
    high: [
      { step: "Sulfate-free shampoo (1–2x per week)", detail: "Never use 3-in-1 body washes on your hair. They're too harsh and strip high porosity hair bare." },
      { step: "Protein treatment (monthly)",           detail: "High porosity hair needs protein to fill the gaps in the cuticle. ApHogee Two-Step is the standard." },
      { step: "Deep condition every wash day",         detail: "Apply a heavy conditioner for 20–30 mins minimum. This is non-negotiable for your hair type." },
      { step: "LOC method while dripping wet",         detail: "Leave-in → Oil → Cream. Each layer seals the previous one in. Do this while hair is still wet." },
      { step: "Seal with shea or castor oil",          detail: "Finish with a thick sealant to trap moisture before it escapes through the open cuticle." },
    ],
    normal: [
      { step: "Co-wash mid-week",          detail: "Rinse with conditioner between shampoo days to keep moisture levels up without over-cleansing." },
      { step: "Shampoo once a week",       detail: "Use a sulfate-free shampoo to cleanse the scalp. Don't skip this — buildup is still a risk." },
      { step: "Leave-in on damp hair",     detail: "Apply your leave-in before hair dries. Products work best on damp strands." },
      { step: "LOC method",                detail: "Liquid → Oil → Cream. Your hair responds well to this — it's your core routine." },
      { step: "Protective style between wash days", detail: "Twists, flat twists or a loose bun keep moisture in and limit daily manipulation." },
    ],
    unsure: [
      { step: "Learn the LOC method",      detail: "Liquid (water-based leave-in) → Oil (castor) → Cream (shea butter). This is the foundation. Learn it well." },
      { step: "Shampoo once a week max",   detail: "Sulfate-free only. Daily washing strips Type 4 hair of the natural oils it struggles to produce." },
      { step: "Deep condition every wash", detail: "Apply a rich conditioner for 20–30 mins. Type 4 hair needs this every single wash day." },
      { step: "Seal with shea butter",     detail: "After the LOC method, seal everything with shea butter. This is what keeps moisture in for days." },
      { step: "Protective style",          detail: "Braids, twists or a loose bun between wash days. Less touching = less breakage." },
    ],
  };

  // If washing daily, add a correction step at the top
  const routine = [...routineMap[porosity]];
  if (wash === "daily") {
    routine.unshift({
      step: "⚠️ Stop daily washing",
      detail: "Washing every day is stripping your scalp of natural oils it needs. Move to 1–2 times a week. Your hair will feel dry at first — that's normal. It adjusts within 2 weeks.",
    });
  }

  const issuesMap: Record<StruggleKey, { issue: string; tip: string }[]> = {
    dryness: [
      { issue: "Moisture loss between wash days",  tip: "Re-moisturise every 2–3 days with a water-based spray. Type 4 hair dries out fast — don't wait until wash day." },
      { issue: "Product buildup blocking moisture", tip: "Heavy products without regular clarifying creates a barrier. Use a clarifying shampoo every 2–4 weeks." },
    ],
    scalp: [
      { issue: "Seborrhoeic dermatitis",      tip: "Persistent flaking and itching often signals seborrhoeic dermatitis — not just dandruff. Look for shampoos with zinc pyrithione or ketoconazole." },
      { issue: "Product buildup on scalp",   tip: "Oils and creams applied to the scalp (not the hair shaft) block follicles and cause irritation. Keep products on the hair, not the roots." },
    ],
    thinning: [
      { issue: "Traction alopecia",          tip: "Tight braids pulling at the hairline is the leading cause of hairline recession in Black men. Keep styles loose, especially at the edges. If it hurts when installed — it's too tight." },
      { issue: "Nutritional deficiency",     tip: "Low iron, vitamin D and biotin are common causes of unexplained thinning. Worth a blood test with your GP before trying anything else." },
    ],
    breakage: [
      { issue: "Dry, weakened strand",       tip: "Breakage means the hair shaft is brittle. Monthly protein treatments (like ApHogee) rebuild the structure from inside the strand." },
      { issue: "Tension from tight styles",  tip: "Braids installed too tight snap the hair at the root over time. Tell your braider explicitly: loose tension, especially at the hairline." },
    ],
  };

  return {
    hairPattern: hairPatternMap[porosity],
    porosity:    porosityDescMap[porosity],
    products:    productsMap[porosity],
    routine,
    watchOut:    issuesMap[struggle],
  };
}

// ─── Component ─────────────────────────────────────────────────────────────────

export function HealthQuiz() {
  const [step, setStep]         = useState(0);
  const [answers, setAnswers]   = useState<Answers>({});
  const [completed, setCompleted] = useState(false);

  const current  = questions[step];
  const selected = answers[current?.id];
  const progress = (step / questions.length) * 100;

  function handleSelect(value: string) {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
  }

  function handleNext() {
    if (step < questions.length - 1) {
      setStep((s) => s + 1);
    } else {
      setCompleted(true);
    }
  }

  function handleBack()    { setStep((s) => s - 1); }
  function handleRestart() { setStep(0); setAnswers({}); setCompleted(false); }

  // ── Results screen ────────────────────────────────────────────────────────────
  if (completed) {
    const results = deriveResults(answers);

    return (
      <section id="quiz" className="px-6 py-24">
        <div className="mx-auto max-w-3xl space-y-10">

          {/* Header */}
          <div className="text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-3xl">
              👑
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Your Hair Profile
            </h2>
            <p className="mt-3 text-muted-foreground">
              Based on your answers — here&apos;s everything you need to know.
            </p>
          </div>

          {/* Hair pattern + porosity pills */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">Estimated Hair Pattern</p>
              <p className="text-lg font-bold text-foreground">{results.hairPattern}</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">Porosity</p>
              <p className="text-lg font-bold text-foreground">{results.porosity.label}</p>
            </div>
          </div>

          {/* Porosity explanation */}
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6">
            <p className="mb-2 text-sm font-semibold text-foreground">What does {results.porosity.label} mean for you?</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{results.porosity.description}</p>
          </div>

          {/* Core routine */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-foreground">Your Core Hair Care Routine</h3>
            <ol className="space-y-3">
              {results.routine.map((item, i) => (
                <li key={i} className="flex gap-4 rounded-xl border border-border bg-card p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.step}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Recommended products */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-foreground">Recommended Products</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {results.products.map((p, i) => (
                <div key={i} className="rounded-xl border border-border bg-card p-4">
                  <p className="text-sm font-semibold text-foreground">{p.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.why}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Watch out for */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-foreground">Watch Out For</h3>
            <div className="space-y-3">
              {results.watchOut.map((w, i) => (
                <div key={i} className="rounded-xl border border-destructive/20 bg-destructive/5 p-4">
                  <p className="text-sm font-semibold text-foreground">⚠️ {w.issue}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{w.tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Retake */}
          <div className="text-center">
            <Button variant="ghost" onClick={handleRestart}>Retake Quiz</Button>
          </div>

        </div>
      </section>
    );
  }

  // ── Quiz screen ───────────────────────────────────────────────────────────────
  return (
    <section id="quiz" className="bg-muted/40 px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <div className="mb-10 max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">Step 2</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s get to know your hair
          </h2>
          <p className="mt-4 text-muted-foreground">Five quick questions. No wrong answers.</p>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Question {step + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="mb-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="mb-6 text-xl font-semibold text-foreground">{current.question}</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {current.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all",
                  selected === opt.value
                    ? "border-primary bg-primary/8 text-foreground"
                    : "border-border bg-background hover:border-primary/40 hover:bg-muted/50 text-foreground"
                )}
              >
                <span className="text-2xl">{opt.emoji}</span>
                <span className="text-sm font-medium">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={handleBack} disabled={step === 0}>← Back</Button>
          <Button onClick={handleNext} disabled={!selected}>
            {step === questions.length - 1 ? "See My Results" : "Next →"}
          </Button>
        </div>
      </div>
    </section>
  );
}
