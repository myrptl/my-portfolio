import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import NumberPlate from "@/components/ui/NumberPlate";
import Panel from "@/components/ui/Panel";
import TextLink from "@/components/ui/TextLink";
import {
  IconName,
  RADIO_BAR_COUNT,
  SectionId,
  TYPEWRITER,
  Utility,
} from "@/constants";
import { activeSocials, copy, profile } from "@/data";
import { useMotionEnabled, useTypewriter } from "@/hooks";
import { cx } from "@/utils";
import Circuit from "./Circuit";
import StartLights from "./StartLights";
import styles from "./Intro.module.css";

const NAME_ID = `${SectionId.Intro}-name`;
const RADIO_BARS = Array.from({ length: RADIO_BAR_COUNT }, (_, index) => index);

function RadioLine() {
  const motionEnabled = useMotionEnabled();
  const text = useTypewriter(profile.radioLines, TYPEWRITER, motionEnabled);

  // Decorative: the same facts are written out in full further down the page.
  return (
    <div className={styles.radio} aria-hidden="true">
      <span className={cx(Utility.meta, styles.radioLabel)}>
        <Icon name={IconName.Headset} />
        {copy.intro.radioLabel}
        <span className={styles.bars}>
          {RADIO_BARS.map((index) => (
            <span key={index} className={styles.bar} />
          ))}
        </span>
      </span>
      <p className={styles.radioText}>
        {text}
        <span className={Utility.caret} />
      </p>
    </div>
  );
}

function DriverCard() {
  return (
    <Panel
      as="aside"
      title={copy.intro.driverCardTitle}
      icon={IconName.Helmet}
      meta={<NumberPlate>{profile.initials}</NumberPlate>}
      aria-label={copy.intro.driverCardLabel}
    >
      <dl className={styles.card}>
        {profile.driverCard.map((row) => (
          <div key={row.label} className={styles.row}>
            <dt className={cx(Utility.meta, styles.rowLabel)}>{row.label}</dt>
            <dd className={styles.rowValue}>{row.value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

export default function Intro() {
  return (
    <section
      id={SectionId.Intro}
      className={styles.intro}
      aria-labelledby={NAME_ID}
    >
      <Container className={cx(Utility.grid, styles.inner)}>
        <div className={styles.main}>
          <StartLights />
          <p className={cx(Utility.meta, styles.kicker)}>{copy.intro.kicker}</p>
          <h1 id={NAME_ID} className={styles.name}>
            <span className={styles.nameLine}>{profile.givenName}</span>
            <span className={cx(styles.nameLine, styles.family)}>
              {profile.familyName}
            </span>
          </h1>
          <p className={styles.role}>
            <Icon name={IconName.Briefcase} />
            {profile.role}, {profile.company}
            <span className={styles.divider} aria-hidden="true" />
            <Icon name={IconName.MapPin} />
            {profile.location}
          </p>
          <RadioLine />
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
                  icon={social.icon}
                >
                  {social.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.side}>
          <DriverCard />
          <Circuit />
        </div>
      </Container>
    </section>
  );
}
