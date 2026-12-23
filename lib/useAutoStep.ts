"use client";

import { useEffect, useRef, useState } from "react";

// Avanza solo de paso en paso mientras el elemento está a la vista. Si el
// visitante elige un paso, se queda ahí. Con prefers-reduced-motion arranca
// en pausa.
export function useAutoStep<T extends HTMLElement>(count: number, ms: number) {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[entries.length - 1].isIntersecting),
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const running = playing && inView;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setStep((s) => (s + 1) % count), ms);
    return () => clearInterval(id);
  }, [running, count, ms]);

  const pick = (i: number) => {
    setPlaying(false);
    setStep(i);
  };

  return { ref, step, playing, running, pick, toggle: () => setPlaying((p) => !p) };
}
