import Container from "@/components/ui/Container";
import MetaLabel from "@/components/ui/MetaLabel";
import TextLink from "@/components/ui/TextLink";
import { IconName, SectionId } from "@/constants";
import { copy, profile } from "@/data";
import { sectionHref } from "@/utils";
import styles from "./Footer.module.css";

const COPYRIGHT = "©";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.flag} aria-hidden="true" />
      <Container className={styles.inner}>
        <p className={styles.signature}>{copy.footer.signature}</p>
        <div className={styles.bar}>
          <MetaLabel as="p">
            {COPYRIGHT} {year} {profile.name}
          </MetaLabel>
          <TextLink
            href={sectionHref(SectionId.Intro)}
            variant="reveal"
            trailingIcon={IconName.ArrowUp}
          >
            {copy.footer.toTop}
          </TextLink>
        </div>
        <p className={styles.small}>
          {copy.footer.colophon} {copy.footer.disclaimer}
        </p>
      </Container>
    </footer>
  );
}
