import { m, useReducedMotion } from "framer-motion";
import { features } from "@/config";
import { REVEAL_VIEWPORT, revealVariants } from "@/constants";

/**
 * Fades and lifts its children in the first time they scroll into view.
 * Renders a plain element when motion is reduced or switched off, so content is never hidden.
 */
export default function Reveal({ as: Tag = "div", className, children }) {
  const prefersReducedMotion = useReducedMotion();

  if (!features.animations || prefersReducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = m[Tag];
  return (
    <MotionTag
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
    >
      {children}
    </MotionTag>
  );
}
