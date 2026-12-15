import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Seal from "@/components/ui/Seal";
import { features } from "@/config";
import {
  CLOCK_TICK_MS,
  IconName,
  NAV_SECTION_IDS,
  SectionId,
  Utility,
} from "@/constants";
import { copy, profile, sections } from "@/data";
import { useLocalTime, useScrollSpy } from "@/hooks";
import { cx, sectionHref } from "@/utils";
import HouseSwitcher from "./HouseSwitcher";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.css";

function LocalClock() {
  const time = useLocalTime(profile.timeZone, CLOCK_TICK_MS);
  return (
    <time dateTime={time.dateTime} className={cx(Utility.meta, styles.clock)}>
      <Icon name={IconName.Hourglass} />
      {copy.localTime(time.label, profile.city)}
    </time>
  );
}

/** Wax-seal monogram, chapter navigation in roman numerals, clock and Lumos/Nox switch. */
export default function Header() {
  const activeId = useScrollSpy(NAV_SECTION_IDS);

  return (
    <header className={styles.header}>
      <Container className={styles.bar}>
        <a href={sectionHref(SectionId.Intro)} className={styles.brand}>
          <Seal>{profile.initials}</Seal>
          <span className={styles.name}>{profile.name}</span>
          <span className={Utility.visuallyHidden}>{copy.homeSuffix}</span>
        </a>

        <nav aria-label={copy.navLabel} className={styles.nav}>
          <ul className={styles.list}>
            {NAV_SECTION_IDS.map((id) => {
              const isActive = id === activeId;
              return (
                <li key={id}>
                  <a
                    href={sectionHref(id)}
                    className={cx(styles.link, isActive && styles.active)}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <span className={styles.numeral}>
                      {sections[id].chapter}
                    </span>
                    {sections[id].label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.tools}>
          {features.localClock && <LocalClock />}
          {features.houseSwitcher && <HouseSwitcher />}
          {features.themeToggle && <ThemeToggle />}
        </div>
      </Container>
    </header>
  );
}
