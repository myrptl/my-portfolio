import { useCallback, useEffect, useState } from "react";

/** A boolean that switches itself off `durationMs` after being raised. */
export function useTimedFlag(durationMs) {
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    if (!isOn) return undefined;
    const id = window.setTimeout(() => setIsOn(false), durationMs);
    return () => window.clearTimeout(id);
  }, [isOn, durationMs]);

  const raise = useCallback(() => setIsOn(true), []);
  return [isOn, raise];
}
