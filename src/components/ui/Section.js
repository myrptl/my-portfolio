import { Utility } from "@/constants";
import { sections } from "@/data";
import Container from "./Container";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import styles from "./Section.module.css";

/** Numbered page section: heading in the narrow left column, content on the right. */
export default function Section({ id, children }) {
  const meta = sections[id];
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <Container className={Utility.grid}>
        <SectionHeading
          id={headingId}
          number={meta.number}
          label={meta.label}
          title={meta.title}
          className={styles.heading}
        />
        <Reveal className={styles.body}>{children}</Reveal>
      </Container>
    </section>
  );
}
