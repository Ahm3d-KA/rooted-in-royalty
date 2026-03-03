"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { useState } from "react";

type Option = { value: string; label: string; emoji: string };
type Question = { id: string; question: string; options: Option[] };

const questions: Question[] = [
  {
    id: "porosity",
    question: "How does your hair react to water and products?",
    options: [
      { value: "low", label: "Water sits on top — products just coat it (Low Porosity)", emoji: "💧" },
      { value: "high", label: "Absorbs quickly but dries out fast (High Porosity)", emoji: "🏜️" },
      { value: "normal", label: "Absorbs well and stays moisturised (Normal Porosity)", emoji: "✅" },
      { value: "unsure", label: "No idea — it's just tightly coiled (Type 4)", emoji: "🤔" },
    ],
  },
  {
    id: "state",
    question: "What is your current hair state?",
    options: [
      { value: "buzzcut", label: "Buzz cut / Very short", emoji: "✂️" },
      { value: "twa", label: "Mini-fro / TWA (Teeny Weeny Afro)", emoji: "✊" },
      { value: "protective", label: "Currently in braids or locs", emoji: "🔒" },
      { value: "loose", label: "Long & loose natural", emoji: "🌿" },
    ],
  },
  {
    id: "struggle",
    question: "What is your biggest daily struggle?",
    options: [
      { value: "dryness", label: "Constant dryness and brittleness", emoji: "🌵" },
      { value: "scalp", label: "Itchy, flaky scalp", emoji: "🔍" },
      { value: "thinning", label: "Thinning or receding hairline", emoji: "⚠️" },
      { value: "breakage", label: "Breakage from tight styles", emoji: "💔" },
    ],
  },
  {
    id: "goal",
    question: "What is your primary hair goal right now?",
    options: [
      { value: "grow", label: "Grow it out safely", emoji: "🌱" },
      { value: "routine", label: "Build a fast, daily moisture routine", emoji: "🗓️" },
      { value: "protective", label: "Get a protective style (braids/twists)", emoji: "🤝" },
      { value: "repair", label: "Repair scalp damage and thinning", emoji: "🛠️" },
    ],
  },
  {
    id: "wash",
    question: "What does your current wash routine look like?",
    options: [
      { value: "daily", label: "Every day — it feels dry after", emoji: "🚿" },
      { value: "weekly", label: "1–2 times a week with shampoo", emoji: "📅" },
      { value: "cowash", label: "Co-washing (conditioner only)", emoji: "🧴" },
      { value: "rarely", label: "I rarely wash it", emoji: "😅" },
    ],
  },
];

export function HealthQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const current = questions[step];
  const selected = answers[current?.id];
  const progress = ((step) / questions.length) * 100;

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

  function handleBack() {
    setStep((s) => s - 1);
  }

  function handleRestart() {
    setStep(0);
    setAnswers({});
    setCompleted(false);
  }

  if (completed) {
    return (
      <section id="quiz" className="bg-muted/40 px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary text-4xl">
            👑
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
            You&apos;re all set
          </h2>
          <p className="mb-8 text-muted-foreground">
            Based on your answers, we&apos;re putting together a personalised guide — covering your hair type, a care routine, and braiding steps tailored to you.
          </p>
          <div className="mb-8 rounded-xl border border-border bg-card p-6 text-left">
            <p className="mb-4 text-sm font-semibold text-foreground">Your answers</p>
            <ul className="space-y-2">
              {questions.map((q) => {
                const ans = answers[q.id];
                const opt = q.options.find((o) => o.value === ans);
                return (
                  <li key={q.id} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span>{opt?.emoji}</span>
                    <span>{opt?.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button size="lg">See My Hair Guide</Button>
            <Button size="lg" variant="ghost" onClick={handleRestart}>
              Retake Quiz
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="bg-muted/40 px-6 py-24">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-10 max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Step 2
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s get to know your hair
          </h2>
          <p className="mt-4 text-muted-foreground">
            Five quick questions. No wrong answers.
          </p>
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
          <h3 className="mb-6 text-xl font-semibold text-foreground">
            {current.question}
          </h3>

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
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={step === 0}
          >
            ← Back
          </Button>
          <Button onClick={handleNext} disabled={!selected}>
            {step === questions.length - 1 ? "See Results" : "Next →"}
          </Button>
        </div>
      </div>
    </section>
  );
}
