import { useEffect, useRef } from "react";

const isTypingTarget = (target) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

/** Calls onMatch when the visitor types `sequence` anywhere outside a form field. */
export function useKeySequence(sequence, onMatch) {
  const buffer = useRef("");
  const callback = useRef(onMatch);

  useEffect(() => {
    callback.current = onMatch;
  }, [onMatch]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key.length !== 1 || isTypingTarget(event.target)) return;
      buffer.current = (buffer.current + event.key.toLowerCase()).slice(
        -sequence.length,
      );
      if (buffer.current === sequence) {
        buffer.current = "";
        callback.current();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [sequence]);
}
