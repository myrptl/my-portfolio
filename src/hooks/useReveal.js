import { useEffect, useRef } from "react";
import {
  REVEAL_CLASS,
  REVEAL_OPTIONS,
  REVEAL_VISIBLE_CLASS,
} from "@/constants";
import { useMotionEnabled } from "./useMotionEnabled";

/**
 * Returns a ref. The element fades up once, the first time it scrolls into view.
 * Classes are added from JS, so content is never hidden when JS or motion is off.
 */
export function useReveal() {
  const ref = useRef(null);
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    const element = ref.current;
    if (!element || !motionEnabled) return undefined;

    element.classList.add(REVEAL_CLASS);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.add(REVEAL_VISIBLE_CLASS);
      observer.disconnect();
    }, REVEAL_OPTIONS);

    observer.observe(element);
    return () => {
      observer.disconnect();
      element.classList.remove(REVEAL_CLASS, REVEAL_VISIBLE_CLASS);
    };
  }, [motionEnabled]);

  return ref;
}
