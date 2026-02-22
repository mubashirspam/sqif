"use client";

import { useEffect, useState } from "react";

export function useRotatingPhrase(phrases: string[], intervalMs = 2200): string {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % phrases.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [phrases, intervalMs]);

  return phrases[activeIndex];
}
