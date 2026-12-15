import Container from "@/components/ui/Container";
import Folio from "@/components/ui/Folio";
import Icon from "@/components/ui/Icon";
import Seal from "@/components/ui/Seal";
import TextLink from "@/components/ui/TextLink";
import { IconName, SectionId, TYPEWRITER, Utility } from "@/constants";
import { activeSocials, copy, profile } from "@/data";
import { useMotionEnabled, useTypewriter } from "@/hooks";
import { cx } from "@/utils";
import SparkleField from "./SparkleField";
import styles from "./Intro.module.css";

const NAME_ID = `${SectionId.Intro}-name`;

function QuillLine() {
  const motionEnabled = useMotionEnabled();
  const text = useTypewriter(profile.quillLines, TYPEWRITER, motionEnabled);

  // Decorative: the same facts are written out in full further down the page.
  return (
    <p className={styles.quill} aria-hidden="true">
      <Icon name={IconName.Quill} className={styles.quillIcon} />
      <span>{text}</span>
      <span className={Utility.caret} />
    </p>
  );
}

function Registration() {
  return (
    <Folio
      as="aside"
      title={copy.intro.registrationTitle}
      icon={IconName.Scroll}
      aria-label={copy.intro.registrationLabel}
    >
      <dl className={styles.registration}>
        {profile.registration.map((row) => (
          <div key={row.label} className={styles.row}>
            <dt className={styles.rowLabel}>{row.label}</dt>
            <dd className={styles.rowValue}>{row.value}</dd>
          </div>
        ))}
      </dl>
      <Seal size="lg" className={styles.seal}>
        {profile.initials}
      </Seal>
    </Folio>
  );
}

export default function Intro() {
  return (
    <section
      id={SectionId.Intro}
      className={styles.intro}
      aria-labelledby={NAME_ID}
    >
      <SparkleField />
      <Container className={cx(Utility.grid, styles.inner)}>
        <div className={styles.main}>
          <p className={cx(Utility.meta, styles.kicker)}>
            <Icon name={IconName.Star} />
            {copy.intro.kicker}
          </p>
          <h1 id={NAME_ID} className={styles.name}>
            <span className={styles.nameLine}>{profile.givenName}</span>
            <span className={cx(styles.nameLine, styles.family)}>
              {profile.familyName}
            </span>
          </h1>
          <p className={styles.role}>
            <Icon name={IconName.Castle} />
            {profile.role}, {profile.company}
            <span className={styles.divider} aria-hidden="true" />
            <Icon name={IconName.MapPin} />
            {profile.location}
          </p>
          <QuillLine />

          <div className={styles.letter}>
            <p className={styles.salutation}>{copy.intro.salutation}</p>
            <p className={styles.positioning}>{profile.positioning}</p>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className={styles.signOff}>
              {copy.intro.signOff}
              <span className={styles.signature}>{profile.name}</span>
            </p>
          </div>

          <ul className={styles.links} aria-label={copy.intro.linksLabel}>
            {activeSocials.map((social) => (
              <li key={social.id}>
                <TextLink
                  href={social.href}
                  external={social.external}
                  icon={social.icon}
                >
                  {social.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.side}>
          <Registration />
        </div>
      </Container>
    </section>
  );
}
