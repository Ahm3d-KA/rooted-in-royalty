"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { useRef, useState } from "react";

type UploadState = "idle" | "dragging" | "preview";

export function PhotoUpload() {
  const [state, setState] = useState<UploadState>("idle");
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
      setState("preview");
    };
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setState("idle");
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function handleClear() {
    setPreview(null);
    setState("idle");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <section id="upload" className="px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 max-w-xl sm:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Step 1
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Upload a photo of your hair
          </h2>
          <p className="mt-4 text-muted-foreground">
            A clear photo helps us understand your hair type and pattern. Natural
            lighting works best — no need for anything fancy.
          </p>
        </div>

        {/* Drop zone */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload photo"
          onClick={() => !preview && inputRef.current?.click()}
          onKeyDown={(e) => e.key === "Enter" && !preview && inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setState("dragging"); }}
          onDragLeave={() => setState("idle")}
          onDrop={handleDrop}
          className={cn(
            "relative flex min-h-56 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-colors sm:min-h-72",
            state === "dragging"
              ? "border-primary bg-primary/5"
              : "border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50",
            preview && "cursor-default"
          )}
        >
          {preview ? (
            /* Preview */
            <div className="relative h-72 w-full overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview}
                alt="Uploaded hair photo"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
              <button
                onClick={(e) => { e.stopPropagation(); handleClear(); }}
                className="absolute right-3 top-3 rounded-full bg-black/60 p-1.5 text-white transition-colors hover:bg-black/80"
                aria-label="Remove photo"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ) : (
            /* Idle / dragging */
            <div className="flex flex-col items-center gap-4 p-8 text-center">
              <div className={cn(
                "flex h-16 w-16 items-center justify-center rounded-full border-2 transition-colors",
                state === "dragging" ? "border-primary bg-primary/10" : "border-border bg-background"
              )}>
                <svg
                  className={cn("h-7 w-7 transition-colors", state === "dragging" ? "text-primary" : "text-muted-foreground")}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {state === "dragging" ? "Drop it here" : "Add a photo of your hair"}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  <span className="hidden sm:inline">Drag & drop or </span>tap to browse &middot; JPG, PNG, WEBP
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Hidden input */}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleChange}
        />

        {/* Actions */}
        <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            Your photo is processed privately and never shared.
          </p>
          <Button
            size="md"
            disabled={!preview}
            onClick={() => document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" })}
          >
            Continue to Quiz →
          </Button>
        </div>
      </div>
    </section>
  );
}
