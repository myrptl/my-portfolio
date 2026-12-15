import { features } from "@/config";
import { PREFERS_REDUCED_MOTION_QUERY } from "@/constants";
import { useMediaQuery } from "./useMediaQuery";

/** False when the visitor prefers reduced motion or animations are switched off. */
export function useMotionEnabled() {
  const prefersReduced = useMediaQuery(PREFERS_REDUCED_MOTION_QUERY);
  return features.animations && !prefersReduced;
}
