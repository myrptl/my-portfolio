import { Utility } from "@/constants";
import { sections } from "@/data";
import { cx } from "@/utils";
import Container from "./Container";
import Kerb from "./Kerb";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import styles from "./Section.module.css";

/** A sector of the page: heading on the left, content on the right, a kerb above. */
export default function Section({ id, children }) {
  const meta = sections[id];
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId}>
      <Kerb />
      <Container className={cx(Utility.grid, styles.inner)}>
        <SectionHeading id={headingId} meta={meta} className={styles.heading} />
        <Reveal className={styles.body}>{children}</Reveal>
      </Container>
    </section>
  );
}
