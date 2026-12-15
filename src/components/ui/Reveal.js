import { useReveal } from "@/hooks";

/** Fades and lifts its children in the first time they scroll into view. */
export default function Reveal({ as: Tag = "div", className, children }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
