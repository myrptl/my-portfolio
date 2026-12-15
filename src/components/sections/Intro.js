import MetaLabel from "@/components/ui/MetaLabel";
import TextLink from "@/components/ui/TextLink";
import { CLOCK_TICK_MS, SectionId, Utility } from "@/constants";
import { features } from "@/config";
import { activeSocials, copy, profile } from "@/data";
import { useLocalTime } from "@/hooks";
import Container from "@/components/ui/Container";
import { cx } from "@/utils";
import styles from "./Intro.module.css";

function LocalTime() {
  const time = useLocalTime(profile.timeZone, CLOCK_TICK_MS);
  return (
    <MetaLabel as="time" dateTime={time.dateTime} className={styles.now}>
      {copy.localTime(time.label, profile.city)}
    </MetaLabel>
  );
}

export default function Intro() {
  return (
    <section
      id={SectionId.Intro}
      className={styles.intro}
      aria-labelledby={`${SectionId.Intro}-name`}
    >
      <Container className={Utility.grid}>
        <div className={styles.metaRow}>
          <MetaLabel>{profile.role}</MetaLabel>
          <MetaLabel>
            {copy.intro.roleAt} {profile.company}
          </MetaLabel>
          <MetaLabel>{profile.location}</MetaLabel>
          {features.localClock && <LocalTime />}
        </div>

        <h1 id={`${SectionId.Intro}-name`} className={styles.name}>
          <span className={styles.nameLine}>{profile.givenName}</span>
          <span className={cx(styles.nameLine, styles.nameOffset)}>
            {profile.familyName}
          </span>
        </h1>

        <MetaLabel as="p" className={styles.label}>
          {copy.intro.aboutLabel}
        </MetaLabel>

        <div className={styles.body}>
          <p className={styles.positioning}>{profile.positioning}</p>
          <div className={styles.about}>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className={styles.links} aria-label={copy.intro.linksLabel}>
            {activeSocials.map((social) => (
              <li key={social.id}>
                <TextLink
                  href={social.href}
                  external={social.external}
                  size="mono"
                  arrow={social.external}
                >
                  {social.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
