import { useEffect, useRef } from "react";
import { CIRCUIT, IconName, LAP } from "@/constants";
import Panel from "@/components/ui/Panel";
import { copy, profile } from "@/data";
import { useMotionEnabled } from "@/hooks";
import styles from "./Circuit.module.css";

const TRACK_ID = "circuit-track";
const LAP_DURATION = `${LAP.seconds}s`;
const TRAIL_DASH = `${LAP.trailLength} ${LAP.pathLength - LAP.trailLength}`;

/**
 * A made-up circuit map. A car laps it with SVG animateMotion, trailed by a highlighted
 * "fastest lap" segment. Under reduced motion the car sits on the start line.
 */
export default function Circuit() {
  const motionEnabled = useMotionEnabled();
  const svgRef = useRef(null);

  // SMIL runs on the main thread, so the lap is paused whenever the map is off screen.
  useEffect(() => {
    const svg = svgRef.current;
    if (!motionEnabled || !svg) return undefined;
    const observer = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations(),
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, [motionEnabled]);

  return (
    <Panel
      title={copy.intro.circuitTitle}
      icon={IconName.MapPin}
      meta={profile.city}
    >
      <svg
        ref={svgRef}
        className={styles.map}
        viewBox={CIRCUIT.viewBox}
        aria-hidden="true"
        focusable="false"
      >
        <path
          id={TRACK_ID}
          className={styles.track}
          d={CIRCUIT.path}
          pathLength={LAP.pathLength}
        />
        <path
          className={styles.centre}
          d={CIRCUIT.path}
          pathLength={LAP.pathLength}
        />
        <path
          className={styles.trail}
          d={CIRCUIT.path}
          pathLength={LAP.pathLength}
          strokeDasharray={TRAIL_DASH}
          strokeDashoffset={LAP.trailLength}
        >
          {motionEnabled && (
            <animate
              attributeName="stroke-dashoffset"
              from={LAP.trailLength}
              to={LAP.trailLength - LAP.pathLength}
              dur={LAP_DURATION}
              repeatCount="indefinite"
            />
          )}
        </path>
        <line className={styles.start} {...CIRCUIT.startLine} />
        <circle
          className={styles.car}
          r={CIRCUIT.carRadius}
          {...(motionEnabled ? {} : CIRCUIT.restingPoint)}
        >
          {motionEnabled && (
            <animateMotion
              dur={LAP_DURATION}
              repeatCount="indefinite"
              rotate="auto"
            >
              <mpath href={`#${TRACK_ID}`} />
            </animateMotion>
          )}
        </circle>
      </svg>
    </Panel>
  );
}
