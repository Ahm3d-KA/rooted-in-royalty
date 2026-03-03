"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { useRef, useState, useEffect } from "react";

type PhotoSlotId = "front" | "left" | "right" | "back" | "top";
type Previews = Record<PhotoSlotId, string | null>;

interface SlotConfig {
  id: PhotoSlotId;
  label: string;
  emoji: string;
  instruction: string;
  tip: string;
}

const slots: SlotConfig[] = [
  {
    id: "front",
    label: "Front",
    emoji: "👤",
    instruction: "Face the camera directly, chin level, hair loose and natural",
    tip: "Face a window for natural light — don't stand in front of one",
  },
  {
    id: "left",
    label: "Left side",
    emoji: "⬅️",
    instruction: "Turn 90° to show your left temple and hairline",
    tip: "Keep your chin level — don't tilt up or down",
  },
  {
    id: "right",
    label: "Right side",
    emoji: "➡️",
    instruction: "Turn 90° to show your right temple and hairline",
    tip: "Symmetry helps spot differences between both sides",
  },
  {
    id: "back",
    label: "Back",
    emoji: "🔄",
    instruction: "Turn around fully — tilt head forward to show nape and crown",
    tip: "Prop your phone up and use the timer, or ask someone to help",
  },
  {
    id: "top",
    label: "Top (crown)",
    emoji: "⬆️",
    instruction: "Hold camera directly above your head, pointing straight down",
    tip: "Shows your parting, crown density, and overall growth pattern",
  },
];

const emptyPreviews: Previews = {
  front: null,
  left:  null,
  right: null,
  back:  null,
  top:   null,
};

export function PhotoUpload() {
  const [previews, setPreviews]     = useState<Previews>(emptyPreviews);
  const [activeSlot, setActiveSlot] = useState<PhotoSlotId | null>(null);

  // camera-related state
  const [devices, setDevices]           = useState<MediaDeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string>("");
  const videoRef                        = useRef<HTMLVideoElement>(null);
  const streamRef                       = useRef<MediaStream | null>(null);

  const uploadedCount = Object.values(previews).filter(Boolean).length;
  const canContinue   = previews.front !== null;

  function openPicker(slotId: PhotoSlotId) {
    setActiveSlot(slotId);
  }

  async function startStream() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }
    try {
      const constraints: MediaStreamConstraints = {
        video: selectedDevice
          ? { deviceId: { exact: selectedDevice } }
          : true,
      };
      const s = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = s;
      if (videoRef.current) videoRef.current.srcObject = s;
    } catch (err) {
      console.error("unable to access camera", err);
    }
  }

  function stopStream() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }

  function closeCamera() {
    stopStream();
    setActiveSlot(null);
  }

  function capture() {
    if (!videoRef.current || !activeSlot) return;
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg");
    setPreviews((prev) => ({ ...prev, [activeSlot]: dataUrl }));
    closeCamera();
  }

  // enumerate devices when a slot is activated
  useEffect(() => {
    if (!activeSlot) return;
    navigator.mediaDevices.enumerateDevices().then((devs) => {
      const cams = devs.filter((d) => d.kind === "videoinput");
      setDevices(cams);
      if (cams.length && !selectedDevice) {
        setSelectedDevice(cams[0].deviceId);
      }
    });
  }, [activeSlot]);

  // restart stream when selectedDevice changes
  useEffect(() => {
    if (activeSlot) {
      startStream();
    }
    // cleanup when unmounting / activeSlot cleared
    return () => {
      stopStream();
    };
  }, [selectedDevice, activeSlot]);

  function clearSlot(slotId: PhotoSlotId, e: React.MouseEvent) {
    e.stopPropagation();
    setPreviews((prev) => ({ ...prev, [slotId]: null }));
  }

  return (
    <section id="upload" className="px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-8 max-w-xl sm:mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Step 1
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Take 5 photos of your hair
          </h2>
          <p className="mt-4 text-muted-foreground">
            Each angle gives us a different view — front, sides, back, and crown.
            When you tap a slot, your computer camera will open (you can choose
            between available devices, including an iPhone on Macs). The more you
            add, the more accurate your results.
          </p>
        </div>

        {/* Continuity Camera banner — desktop only */}
        <div className="mb-6 hidden items-start gap-3 rounded-xl border border-border bg-muted/40 px-4 py-3 sm:flex">
          <span className="text-lg leading-none">📱</span>
          <p className="text-xs leading-relaxed text-muted-foreground">
            <strong className="text-foreground">On a Mac with an iPhone nearby?</strong>{" "}
            When you tap any slot below, your iPhone will appear as a camera option automatically — no cables or apps needed.
          </p>
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {slots.map((slot) => {
            const preview = previews[slot.id];
            return (
              <div
                key={slot.id}
                role="button"
                tabIndex={0}
                aria-label={`Add ${slot.label} photo`}
                onClick={() => openPicker(slot.id)}
                onKeyDown={(e) => e.key === "Enter" && openPicker(slot.id)}
                className={cn(
                  "group relative cursor-pointer overflow-hidden rounded-2xl border-2 transition-all",
                  preview
                    ? "border-primary"
                    : "border-dashed border-border hover:border-primary/50 hover:bg-muted/30"
                )}
              >
                {preview ? (
                  /* Filled slot */
                  <div className="relative aspect-square">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={preview}
                      alt={`${slot.label} photo`}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />

                    {/* Gold tick */}
                    <div className="absolute left-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                      <svg className="h-3 w-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={(e) => clearSlot(slot.id, e)}
                      className="absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white transition-colors hover:bg-black/80"
                      aria-label={`Remove ${slot.label} photo`}
                    >
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>

                    {/* Label */}
                    <p className="absolute bottom-2 left-2 text-xs font-bold text-white">{slot.label}</p>
                  </div>
                ) : (
                  /* Empty slot */
                  <div className="flex aspect-square flex-col items-center justify-center gap-2 p-3 text-center sm:p-4">
                    <span className="text-xl sm:text-2xl">{slot.emoji}</span>
                    <p className="text-xs font-semibold text-foreground">{slot.label}</p>
                    <p className="hidden text-xs leading-snug text-muted-foreground sm:block">
                      {slot.instruction}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {/* Tips card — fills 6th slot on desktop */}
          <div className="hidden flex-col justify-center gap-2 rounded-2xl border border-dashed border-border bg-muted/20 p-4 sm:flex">
            <p className="text-xs font-semibold text-foreground">Tips for better photos</p>
            <ul className="space-y-1 text-xs leading-snug text-muted-foreground">
              <li>Natural light, face a window</li>
              <li>Hair loose and dry</li>
              <li>No filter or flash</li>
              <li>Portrait mode if available</li>
            </ul>
          </div>
        </div>

        {/* Mobile tips */}
        <div className="mt-4 rounded-xl border border-border bg-muted/20 p-4 sm:hidden">
          <p className="mb-1.5 text-xs font-semibold text-foreground">Tips for better photos</p>
          <ul className="space-y-1 text-xs leading-snug text-muted-foreground">
            <li>Natural light, face a window &middot; Hair loose and dry &middot; No filter or flash</li>
          </ul>
        </div>

        {/* camera capture modal */}
        {activeSlot && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="relative w-full max-w-md rounded-xl bg-background p-4">
              <h3 className="mb-2 text-lg font-bold text-foreground">
                Capture {slots.find((s) => s.id === activeSlot)?.label} photo
              </h3>
              <div className="mb-2">
                <select
                  value={selectedDevice}
                  onChange={(e) => setSelectedDevice(e.target.value)}
                  className="w-full rounded border border-border bg-background p-2"
                >
                  {devices.map((d) => (
                    <option key={d.deviceId} value={d.deviceId}>
                      {d.label || `Camera ${d.deviceId}`}
                    </option>
                  ))}
                </select>
              </div>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="aspect-video w-full rounded bg-black"
              />
              <div className="mt-3 flex justify-end gap-2">
                <Button size="sm" variant="secondary" onClick={closeCamera}>
                  Cancel
                </Button>
                <Button size="sm" onClick={capture}>
                  Take photo
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">
              {uploadedCount === 0 && "Add at least a front photo to continue"}
              {uploadedCount > 0 && uploadedCount < 5 && `${uploadedCount} of 5 photos added — more photos = better results`}
              {uploadedCount === 5 && "All 5 photos added ✓"}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Photos are processed privately and never shared.
            </p>
          </div>
          <Button
            size="md"
            disabled={!canContinue}
            onClick={() => document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" })}
          >
            Continue to Quiz →
          </Button>
        </div>

      </div>
    </section>
  );
}
