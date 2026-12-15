import Container from "@/components/ui/Container";
import MetaLabel from "@/components/ui/MetaLabel";
import TextLink from "@/components/ui/TextLink";
import { SectionId, Utility } from "@/constants";
import { copy, profile } from "@/data";
import { cx, sectionHref } from "@/utils";
import styles from "./Footer.module.css";

const COPYRIGHT = "©";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container className={Utility.grid}>
        <MetaLabel as="p" className={styles.colophon}>
          {copy.footer.colophon}
        </MetaLabel>
        <div className={cx(styles.end, Utility.meta)}>
          <p>
            {COPYRIGHT} {year} {profile.name}
          </p>
          <TextLink href={sectionHref(SectionId.Intro)} variant="reveal">
            {copy.footer.toTop}
          </TextLink>
        </div>
      </Container>
    </footer>
  );
}
