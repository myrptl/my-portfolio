import { Utility } from "@/constants";
import { sections } from "@/data";
import { cx } from "@/utils";
import Container from "./Container";
import Footprints from "./Footprints";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import styles from "./Section.module.css";

/** A chapter of the page: heading on the left, content on the right, footprints above. */
export default function Section({ id, children }) {
  const meta = sections[id];
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId}>
      <Footprints />
      <Container className={cx(Utility.grid, styles.inner)}>
        <SectionHeading id={headingId} meta={meta} className={styles.heading} />
        <Reveal className={styles.body}>{children}</Reveal>
      </Container>
    </section>
  );
}
