"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PhotoBackdrop } from "@/components/ui/photo-backdrop";
import { cn } from "@/lib/utils/cn";
import type { CirclePhoto } from "../content/about";

export const SLIDE_MS = 5000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Round photos that fade to the next one every few seconds. The button pauses them (WCAG 2.2.2);
 * for people who prefer reduced motion they stay still until started.
 */
export function CircleSlideshow({
  circles,
  labels,
}: {
  circles: ReadonlyArray<{ key: string; name: string; photos: readonly CirclePhoto[] }>;
  labels: { pause: string; play: string };
}) {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  const playing = choice ?? !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setStep((s) => s + 1), SLIDE_MS);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div className="space-y-8 text-center">
      <ul className="grid justify-items-center gap-8 md:grid-cols-3 lg:gap-16">
        {circles.map(({ key, name, photos }) => (
          <li
            key={key}
            className="photo-frame flex aspect-square w-full max-w-90 items-center justify-center rounded-full border-[0.875rem] border-surface shadow-md"
          >
            {photos.map(({ src, position }, i) => {
              const active = i === step % photos.length;
              return (
                <span
                  key={src}
                  data-active={active}
                  className={cn(
                    "absolute inset-0 -z-10 transition-opacity duration-1000",
                    active ? "opacity-100" : "opacity-0",
                  )}
                >
                  <PhotoBackdrop
                    src={src}
                    position={position}
                    // The photos are landscape, so a round crop needs more width than the circle has.
                    sizes="(min-width: 80rem) 40rem, (min-width: 48rem) 55vw, 40rem"
                  />
                </span>
              );
            })}
            <p className="px-3 text-center text-2xl font-bold photo-panel md:text-lg lg:text-2xl">
              {name}
            </p>
          </li>
        ))}
      </ul>
      <Button variant="secondary" onClick={() => setChoice(!playing)}>
        <Icon name={playing ? "pause" : "play"} size={18} />
        {playing ? labels.pause : labels.play}
      </Button>
    </div>
  );
}
