import { Utility } from "@/constants";
import { sections } from "@/data";
import { cx } from "@/utils";
import Container from "./Container";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import WaveRule from "./WaveRule";
import styles from "./Section.module.css";

/** Numbered page section: prompt and title on the left, content on the right. */
export default function Section({ id, children }) {
  const meta = sections[id];
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <WaveRule />
      <Container className={cx(Utility.grid, styles.inner)}>
        <SectionHeading id={headingId} meta={meta} className={styles.heading} />
        <Reveal className={styles.body}>{children}</Reveal>
      </Container>
    </section>
  );
}
