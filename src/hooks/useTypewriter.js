import { useEffect, useState } from "react";

const INITIAL = { line: 0, chars: 0, deleting: false };

/**
 * Types each line, holds it, deletes it, then moves to the next, forever.
 * When disabled it returns the first line in full and never schedules a timer.
 */
export function useTypewriter(
  lines,
  { typeMs, deleteMs, holdMs, startDelayMs },
  enabled,
) {
  const [state, setState] = useState(INITIAL);

  useEffect(() => {
    if (!enabled) return undefined;

    const current = lines[state.line];
    const isStart = state === INITIAL;
    const isFull = !state.deleting && state.chars === current.length;
    const isEmpty = state.deleting && state.chars === 0;

    let delay = state.deleting ? deleteMs : typeMs;
    if (isStart) delay = startDelayMs;
    if (isFull) delay = holdMs;

    const id = window.setTimeout(() => {
      setState((prev) => {
        if (isFull) return { ...prev, deleting: true };
        if (isEmpty)
          return {
            line: (prev.line + 1) % lines.length,
            chars: 0,
            deleting: false,
          };
        return { ...prev, chars: prev.chars + (prev.deleting ? -1 : 1) };
      });
    }, delay);

    return () => window.clearTimeout(id);
  }, [state, enabled, lines, typeMs, deleteMs, holdMs, startDelayMs]);

  return enabled ? lines[state.line].slice(0, state.chars) : lines[0];
}
