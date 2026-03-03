"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { useState } from "react";

type Option   = { value: string; label: string; emoji: string };
type Question = { id: string; question: string; options: Option[] };
type Answers  = Record<string, string>;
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
      { value: "dryness",  label: "Constant dryness and brittleness",  emoji: "🌵" },
      { value: "scalp",    label: "Itchy, flaky scalp",                emoji: "🔍" },
      { value: "thinning", label: "Thinning or receding hairline",     emoji: "⚠️" },
      { value: "breakage", label: "Breakage from tight styles",        emoji: "💔" },
    ],
  },
  {
    id: "goal",
    question: "What is your primary hair goal right now?",
    options: [
      { value: "grow",       label: "Grow it out safely",                     emoji: "🌱" },
      { value: "routine",    label: "Build a fast, daily moisture routine",    emoji: "🗓️" },
      { value: "protective", label: "Get a protective style (braids/twists)", emoji: "🤝" },
      { value: "repair",     label: "Repair scalp damage and thinning",       emoji: "🛠️" },
    ],
  },
  {
    id: "wash",
    question: "What does your current wash routine look like?",
    options: [
      { value: "daily",   label: "Every day",            emoji: "🚿" },
      { value: "weekly",  label: "Once or twice a week", emoji: "📅" },
      { value: "monthly", label: "Monthly",              emoji: "🗓️" },
      { value: "rarely",  label: "Rarely",               emoji: "😅" },
    ],
  },
  {
    id: "style",
    question: "What style are you working towards?",
    options: [
      { value: "braids",   label: "Braids or cornrows",            emoji: "🤝" },
      { value: "locs",     label: "Locs or dreadlocks",            emoji: "🌿" },
      { value: "twistout", label: "Twist out or wash and go",      emoji: "💫" },
      { value: "growing",  label: "Just growing it out naturally", emoji: "🌱" },
    ],
  },
];

// ─── Results logic ──────────────────────────────────────────────────────────

interface ScheduleDay {
  day: string;
  tasks: string[];
}

interface Results {
  hairPattern:    string;
  porosity:       { label: string; description: string };
  products:       { name: string; why: string; url: string }[];
  schedule:       ScheduleDay[];
  watchOut:       { issue: string; tip: string }[];
  priorityAction: string;
}

function derivePriorityAction(porosity: PorosityKey, struggle: StruggleKey, wash: string): string {
  if (wash === "daily") {
    return "Stop washing your hair daily — it's stripping the oils your scalp needs. Move to 1–2 times a week. Your hair will feel dry for the first 2 weeks while it adjusts. This is the single biggest change you can make right now.";
  }
  if (struggle === "scalp") {
    return "See your GP if the flaking has lasted more than 3 months. Persistent itching and flaking is likely seborrhoeic dermatitis — not standard dandruff. A medicated shampoo with zinc pyrithione or ketoconazole will clear it faster than any hair product.";
  }
  if (struggle === "thinning") {
    return "Stop all tight styles immediately. Braids, cornrows, and edges pulled tight are the leading cause of hairline recession in Black men. Give your edges 4–6 weeks completely free of tension before assessing the damage.";
  }
  if (porosity === "low" && struggle === "dryness") {
    return "Steam your hair before every product application. Your cuticles are sealed shut — nothing penetrates without heat. Use a heat cap, a warm towel wrap, or apply products in a hot shower before drying off.";
  }
  if (porosity === "high" && struggle === "breakage") {
    return "Do a protein treatment this week. High porosity and breakage together mean the strand structure is compromised. ApHogee Two-Step or a rice protein mask will start rebuilding it — do this before anything else.";
  }
  if (porosity === "high") {
    return "Start the LOC method tonight. Liquid (water-based leave-in) → Oil (castor) → Cream (shea butter). In that exact order, every wash day. This is the single most important routine for high porosity hair.";
  }
  if (porosity === "low") {
    return "Stop applying products to dry hair. Low porosity hair absorbs nothing unless the cuticle is open. Always apply products to soaking wet hair immediately after washing — before you reach for a towel.";
  }
  if (porosity === "normal") {
    return "Start a weekly deep condition. You have the most forgiving hair type, but skipping deep conditioning is still the fastest route to dryness and breakage. Twenty minutes once a week is all it takes.";
  }
  return "Learn the LOC method before anything else. Liquid (water-based leave-in) → Oil (castor) → Cream (shea butter). This single routine, done consistently, solves most Type 4 hair problems.";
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

  const productsMap: Record<PorosityKey, { name: string; why: string; url: string }[]> = {
    low: [
      {
        name: "SheaMoisture Manuka Honey & Yogurt Shampoo",
        why:  "Gentle clarifying — removes buildup without stripping natural oils",
        url:  "https://www.amazon.co.uk/s?k=sheamoisture+manuka+honey+yogurt+shampoo",
      },
      {
        name: "Pure aloe vera gel",
        why:  "Lightweight moisture that actually penetrates low porosity hair",
        url:  "https://www.amazon.co.uk/s?k=pure+aloe+vera+gel+hair+natural",
      },
      {
        name: "Jojoba oil",
        why:  "Mimics scalp sebum and is light enough not to block the cuticle",
        url:  "https://www.hollandandbarrett.com/search/?query=jojoba+oil",
      },
      {
        name: "Heat cap or hooded dryer",
        why:  "Opens the cuticle so deep conditioner can actually absorb",
        url:  "https://www.amazon.co.uk/s?k=hair+heat+cap+deep+conditioning",
      },
    ],
    high: [
      {
        name: "SheaMoisture Jamaican Black Castor Oil Masque",
        why:  "Heavy-duty deep conditioner that restores moisture balance",
        url:  "https://www.amazon.co.uk/s?k=sheamoisture+jamaican+black+castor+oil+masque",
      },
      {
        name: "ApHogee Two-Step Protein Treatment",
        why:  "Rebuilds the strand structure — do this monthly",
        url:  "https://www.amazon.co.uk/s?k=aphogee+two+step+protein+treatment",
      },
      {
        name: "Raw shea butter",
        why:  "Thick sealant that locks moisture into the open cuticle",
        url:  "https://www.hollandandbarrett.com/search/?query=raw+shea+butter",
      },
      {
        name: "Jamaican Black Castor Oil",
        why:  "Heavy sealing oil that also promotes scalp circulation and growth",
        url:  "https://www.amazon.co.uk/s?k=jamaican+black+castor+oil",
      },
    ],
    normal: [
      {
        name: "Cantu Shea Butter Leave-In Conditioning Cream",
        why:  "Balanced hydration without weighing down the curl",
        url:  "https://www.superdrug.com/search?q=cantu+leave+in+conditioning+cream",
      },
      {
        name: "Argan oil",
        why:  "Medium-weight oil for the LOC method seal step",
        url:  "https://www.amazon.co.uk/s?k=argan+oil+hair",
      },
      {
        name: "SheaMoisture Curl Enhancing Smoothie",
        why:  "Defines the curl pattern and adds lasting moisture",
        url:  "https://www.amazon.co.uk/s?k=sheamoisture+curl+enhancing+smoothie",
      },
      {
        name: "Sulfate-free shampoo",
        why:  "Cleanses without stripping the natural oils your hair retains well",
        url:  "https://www.amazon.co.uk/s?k=sulfate+free+shampoo+natural+hair+type+4",
      },
    ],
    unsure: [
      {
        name: "SheaMoisture 100% Raw Shea Butter Conditioner",
        why:  "Rich, heavy moisture designed for Type 4 coily hair",
        url:  "https://www.amazon.co.uk/s?k=sheamoisture+raw+shea+butter+conditioner",
      },
      {
        name: "Jamaican Black Castor Oil",
        why:  "Seals moisture into the cuticle and strengthens the strand",
        url:  "https://www.amazon.co.uk/s?k=jamaican+black+castor+oil",
      },
      {
        name: "Water-based leave-in spray",
        why:  "First step of the LOC method — your daily hydration base",
        url:  "https://www.amazon.co.uk/s?k=water+based+leave+in+conditioner+spray+natural+hair",
      },
      {
        name: "Raw shea butter",
        why:  "Final seal to keep moisture locked in for 2–3 days",
        url:  "https://www.hollandandbarrett.com/search/?query=raw+shea+butter",
      },
    ],
  };

  const scheduleMap: Record<PorosityKey, ScheduleDay[]> = {
    low: [
      { day: "Mon", tasks: ["Re-moisturise with aloe vera spray on damp hair"] },
      { day: "Tue", tasks: [] },
      { day: "Wed", tasks: ["Co-wash — rinse with conditioner, no shampoo", "Seal with jojoba oil while still wet"] },
      { day: "Thu", tasks: ["Re-moisturise if hair feels dry"] },
      { day: "Fri", tasks: [] },
      { day: "Sat", tasks: ["Full wash day", "Clarifying shampoo to clear buildup", "Deep condition under heat cap — 20–30 mins", "Apply leave-in while soaking wet, then seal with jojoba oil"] },
      { day: "Sun", tasks: ["Protective style — flat twists or a loose bun"] },
    ],
    high: [
      { day: "Mon", tasks: ["LOC method — leave-in spray → castor oil → shea butter"] },
      { day: "Tue", tasks: ["Re-seal with shea butter if hair feels dry"] },
      { day: "Wed", tasks: ["Co-wash + 30-min deep condition", "LOC method while hair is still wet"] },
      { day: "Thu", tasks: ["LOC method"] },
      { day: "Fri", tasks: [] },
      { day: "Sat", tasks: ["Full wash day", "Sulfate-free shampoo", "Protein treatment (once a month)", "Deep condition — 30 mins minimum", "LOC method + shea butter seal"] },
      { day: "Sun", tasks: ["Protective style"] },
    ],
    normal: [
      { day: "Mon", tasks: ["Re-moisturise with leave-in spray on damp hair"] },
      { day: "Tue", tasks: [] },
      { day: "Wed", tasks: ["Co-wash — conditioner rinse to refresh moisture"] },
      { day: "Thu", tasks: ["LOC method — leave-in → oil → cream"] },
      { day: "Fri", tasks: [] },
      { day: "Sat", tasks: ["Full wash day", "Sulfate-free shampoo", "Deep condition — 20 mins", "LOC method while damp"] },
      { day: "Sun", tasks: ["Protective style — twists or flat twists"] },
    ],
    unsure: [
      { day: "Mon", tasks: ["LOC method — water-based leave-in → castor oil → shea butter"] },
      { day: "Tue", tasks: ["Re-seal with shea butter if dry"] },
      { day: "Wed", tasks: ["Spritz hair with water, then seal with butter"] },
      { day: "Thu", tasks: ["LOC method"] },
      { day: "Fri", tasks: [] },
      { day: "Sat", tasks: ["Full wash day", "Sulfate-free shampoo", "Deep condition — 30 mins minimum", "LOC method + shea butter seal"] },
      { day: "Sun", tasks: ["Protective style — braids, twists, or loose bun"] },
    ],
  };

  const issuesMap: Record<StruggleKey, { issue: string; tip: string }[]> = {
    dryness: [
      { issue: "Moisture loss between wash days",  tip: "Re-moisturise every 2–3 days with a water-based spray. Type 4 hair dries out fast — don't wait until wash day." },
      { issue: "Product buildup blocking moisture", tip: "Heavy products without regular clarifying create a barrier. Use a clarifying shampoo every 2–4 weeks." },
    ],
    scalp: [
      { issue: "Seborrhoeic dermatitis",    tip: "Persistent flaking and itching often signals seborrhoeic dermatitis — not just dandruff. Look for shampoos with zinc pyrithione or ketoconazole." },
      { issue: "Product buildup on scalp",  tip: "Oils and creams applied to the scalp block follicles and cause irritation. Keep products on the hair shaft, not the roots." },
    ],
    thinning: [
      { issue: "Traction alopecia",         tip: "Tight braids pulling at the hairline is the leading cause of hairline recession in Black men. Keep styles loose — especially at the edges. If it hurts when installed, it's too tight." },
      { issue: "Nutritional deficiency",    tip: "Low iron, vitamin D, and biotin are common causes of unexplained thinning. Worth a blood test with your GP before trying any supplements." },
    ],
    breakage: [
      { issue: "Dry, weakened strand",      tip: "Breakage means the hair shaft is brittle. Monthly protein treatments (like ApHogee) rebuild the structure from inside the strand." },
      { issue: "Tension from tight styles", tip: "Braids installed too tight snap the hair at the root over time. Tell your braider explicitly: loose tension, especially at the hairline." },
    ],
  };

  return {
    hairPattern:    hairPatternMap[porosity],
    porosity:       porosityDescMap[porosity],
    products:       productsMap[porosity],
    schedule:       scheduleMap[porosity],
    watchOut:       issuesMap[struggle],
    priorityAction: derivePriorityAction(porosity, struggle, wash),
  };
}

// ─── Component ──────────────────────────────────────────────────────────────

export function HealthQuiz() {
  const [step, setStep]           = useState(0);
  const [answers, setAnswers]     = useState<Answers>({});
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [reviewing, setReviewing] = useState(false);
  const [completed, setCompleted] = useState(false);

  const current  = questions[step];
  const selected = answers[current?.id];
  const progress = ((step + 1) / questions.length) * 100;

  function handleSelect(value: string) {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
  }

  function handleNext() {
    if (step < questions.length - 1) {
      setDirection("forward");
      setStep((s) => s + 1);
    } else {
      setReviewing(true);
    }
  }

  function handleBack() {
    if (reviewing) {
      setReviewing(false);
    } else {
      setDirection("back");
      setStep((s) => s - 1);
    }
  }

  function handleConfirm() { setReviewing(false); setCompleted(true); }
  function handleRestart()  { setStep(0); setAnswers({}); setReviewing(false); setCompleted(false); }

  // ── Results screen ───────────────────────────────────────────────────────
  if (completed) {
    const results = deriveResults(answers);

    return (
      <section id="quiz" className="px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-6 sm:space-y-10">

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

          {/* Do This First */}
          <div className="rounded-2xl border-2 border-primary bg-primary/10 p-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Do This First</p>
            <p className="text-sm font-semibold leading-relaxed text-foreground">{results.priorityAction}</p>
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
            <p className="mb-2 text-sm font-semibold text-foreground">
              What does {results.porosity.label} mean for you?
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">{results.porosity.description}</p>
          </div>

          {/* Weekly schedule */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-foreground">Your Weekly Hair Care Schedule</h3>
            <div className="space-y-2">
              {results.schedule.map((day) => (
                <div
                  key={day.day}
                  className={cn(
                    "flex gap-4 rounded-xl border p-3 sm:p-4",
                    day.tasks.length > 0
                      ? "border-border bg-card"
                      : "border-dashed border-border bg-transparent"
                  )}
                >
                  <p className={cn(
                    "w-8 shrink-0 pt-0.5 text-sm font-bold",
                    day.tasks.length > 0 ? "text-primary" : "text-muted-foreground"
                  )}>
                    {day.day}
                  </p>
                  {day.tasks.length > 0 ? (
                    <ul className="space-y-0.5">
                      {day.tasks.map((task, i) => (
                        <li key={i} className="text-sm text-foreground">{task}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">Rest</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recommended products */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-foreground">Recommended Products</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {results.products.map((p, i) => (
                <a
                  key={i}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-primary/5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                      {p.name}
                    </p>
                    <svg
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.why}</p>
                </a>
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

  // ── Review screen ────────────────────────────────────────────────────────
  if (reviewing) {
    return (
      <section id="quiz" className="bg-muted/40 px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">Almost there</p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Does this look right?
            </h2>
            <p className="mt-4 text-muted-foreground">Check your answers before we build your profile.</p>
          </div>

          <div className="mb-8 space-y-4 rounded-2xl border border-border bg-card p-6">
            {questions.map((q) => {
              const opt = q.options.find((o) => o.value === answers[q.id]);
              return (
                <div key={q.id} className="flex items-start gap-3">
                  <span className="mt-0.5 text-xl leading-none">{opt?.emoji}</span>
                  <div>
                    <p className="text-xs text-muted-foreground">{q.question}</p>
                    <p className="text-sm font-semibold text-foreground">{opt?.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={handleBack}>← Edit answers</Button>
            <Button onClick={handleConfirm}>See My Results →</Button>
          </div>
        </div>
      </section>
    );
  }

  // ── Quiz screen ──────────────────────────────────────────────────────────
  return (
    <section id="quiz" className="bg-muted/40 px-6 py-16 sm:py-24">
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

        {/* Question card — key triggers remount, direction drives animation */}
        <div
          key={step}
          className={cn(
            "mb-8 rounded-2xl border border-border bg-card p-6 sm:p-8",
            direction === "forward" ? "animate-slide-from-right" : "animate-slide-from-left"
          )}
        >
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
                    : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-muted/50"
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
            {step === questions.length - 1 ? "Review Answers" : "Next →"}
          </Button>
        </div>
      </div>
    </section>
  );
}
