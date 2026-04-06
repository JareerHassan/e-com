"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
};

function parseEnd(end: Date | string): number {
  return typeof end === "string" ? new Date(end).getTime() : end.getTime();
}

export function useCountdown(end: Date | string | null): CountdownParts {
  const endMs = useMemo(() => (end ? parseEnd(end) : 0), [end]);

  const compute = useCallback((): CountdownParts => {
    if (!end || !endMs) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        expired: true,
      };
    }
    const now = Date.now();
    const diff = Math.max(0, endMs - now);
    if (diff === 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    }
    const days = Math.floor(diff / (24 * 60 * 60 * 1000));
    const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const minutes = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
    const seconds = Math.floor((diff % (60 * 1000)) / 1000);
    return { days, hours, minutes, seconds, expired: false };
  }, [end, endMs]);

  const [parts, setParts] = useState<CountdownParts>(() => compute());

  useEffect(() => {
    const tick = () => setParts(compute());
    const id = window.setInterval(tick, 1000);
    const handle = window.setTimeout(tick, 0);
    return () => {
      clearInterval(id);
      clearTimeout(handle);
    };
  }, [compute]);

  return parts;
}

export function pad2(n: number) {
  return n.toString().padStart(2, "0");
}
