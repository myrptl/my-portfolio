import { MAIN_CONTENT_ID } from "@/constants";
import { copy } from "@/data";
import { sectionHref } from "@/utils";
import styles from "./SkipLink.module.css";

export default function SkipLink() {
  return (
    <a href={sectionHref(MAIN_CONTENT_ID)} className={styles.skip}>
      {copy.skipToContent}
    </a>
  );
}
