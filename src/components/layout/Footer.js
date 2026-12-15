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
      <Container className={styles.bar}>
        <MetaLabel as="p">
          {COPYRIGHT} {year} {profile.name}
        </MetaLabel>
        <MetaLabel as="p" className={styles.colophon}>
          {copy.footer.colophon}
        </MetaLabel>
        <TextLink
          href={sectionHref(SectionId.Intro)}
          variant="reveal"
          trailingIcon={IconName.ArrowUp}
          className={styles.top}
        >
          {copy.footer.toTop}
        </TextLink>
      </Container>
    </footer>
  );
}
