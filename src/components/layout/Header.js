import Container from "@/components/ui/Container";
import MetaLabel from "@/components/ui/MetaLabel";
import { features } from "@/config";
import { NAV_SECTION_IDS, SectionId } from "@/constants";
import { copy, profile, sections } from "@/data";
import { useScrollSpy } from "@/hooks";
import { cx, sectionHref } from "@/utils";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.css";

export default function Header() {
  const activeId = useScrollSpy(NAV_SECTION_IDS);

  return (
    <header className={styles.header}>
      <Container className={styles.bar}>
        <a
          href={sectionHref(SectionId.Intro)}
          className={styles.brand}
          aria-label={copy.homeLabel}
        >
          {profile.name}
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
                    <MetaLabel className={styles.number}>
                      {sections[id].number}
                    </MetaLabel>
                    <MetaLabel>{sections[id].label}</MetaLabel>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {features.darkMode && (
          <div className={styles.toggle}>
            <ThemeToggle />
          </div>
        )}
      </Container>
    </header>
  );
}
