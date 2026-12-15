import { PROMPT, Utility } from "@/constants";
import { cx } from "@/utils";
import styles from "./Prompt.module.css";

/** A shell prompt line: user@host:~$ command */
export default function Prompt({
  user = PROMPT.user,
  command,
  caret = false,
  className,
  children,
}) {
  return (
    <p className={cx(styles.prompt, className)}>
      <span className={styles.user}>
        {user}@{PROMPT.host}
      </span>
      <span className={styles.path}>:{PROMPT.path}</span>
      <span className={styles.symbol}>{PROMPT.symbol}</span>{" "}
      <span className={styles.command}>{command}</span>
      {children}
      {caret && <span className={Utility.caret} aria-hidden="true" />}
    </p>
  );
}
