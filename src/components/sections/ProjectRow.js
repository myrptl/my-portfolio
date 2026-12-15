import BulletList from "@/components/ui/BulletList";
import InlineList from "@/components/ui/InlineList";
import MetaLabel from "@/components/ui/MetaLabel";
import { copy } from "@/data";
import { cx, formatDateRange } from "@/utils";
import styles from "./ProjectRow.module.css";

function Block({ label, wide = false, children }) {
  return (
    <div className={cx(styles.block, wide && styles.wide)}>
      <MetaLabel as="h4">{label}</MetaLabel>
      {children}
    </div>
  );
}

export default function ProjectRow({ project, number, role }) {
  const period = formatDateRange(role.start, role.end);

  return (
    <li className={styles.row}>
      <article aria-labelledby={`project-${project.id}`}>
        <header className={styles.head}>
          <MetaLabel className={styles.number}>{number}</MetaLabel>
          <h3 id={`project-${project.id}`} className={styles.name}>
            {project.name}
          </h3>
          <div className={styles.byline}>
            <MetaLabel>{project.kind}</MetaLabel>
            <MetaLabel>{project.client}</MetaLabel>
            <MetaLabel>{period}</MetaLabel>
          </div>
        </header>

        <div className={styles.details}>
          <Block label={copy.project.problem}>
            <p className={styles.text}>{project.problem}</p>
          </Block>
          <Block label={copy.project.built}>
            <BulletList items={project.built} />
          </Block>
          <Block label={copy.project.stack}>
            <InlineList items={project.stack} label={copy.project.stack} />
          </Block>
          {project.outcome && (
            <Block label={copy.project.outcome} wide>
              <p className={styles.outcome}>{project.outcome}</p>
            </Block>
          )}
        </div>
      </article>
    </li>
  );
}
