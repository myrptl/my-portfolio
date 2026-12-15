import { useEffect, useRef, useState } from "react";
import Prompt from "@/components/ui/Prompt";
import TextLink from "@/components/ui/TextLink";
import Window from "@/components/ui/Window";
import {
  IconName,
  PROMPT,
  TERMINAL_HISTORY_LIMIT,
  TERMINAL_INPUT_ID,
  TerminalAction,
  Utility,
} from "@/constants";
import { copy } from "@/data";
import { terminalCommands } from "@/data/terminal";
import { useTheme } from "@/hooks";
import styles from "./Terminal.module.css";

const HISTORY_KEYS = { up: "ArrowUp", down: "ArrowDown" };

function OutputLine({ line }) {
  if (!line.href) return <p>{line.text}</p>;
  return (
    <p>
      <TextLink href={line.href} download={line.download} variant="reveal">
        {line.text}
      </TextLink>
    </p>
  );
}

/** A tiny shell. Commands and their answers come from data/terminal.js. */
export default function Terminal() {
  const [entries, setEntries] = useState([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const { toggleTheme } = useTheme();
  const logRef = useRef(null);
  const nextId = useRef(0);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [entries]);

  const run = (raw) => {
    const input = raw.trim();
    if (!input) return;
    const [name] = input.toLowerCase().split(/\s+/);
    const command = terminalCommands[name];

    setHistory((prev) => [input, ...prev].slice(0, TERMINAL_HISTORY_LIMIT));
    setCursor(-1);

    if (command?.action === TerminalAction.Clear) {
      setEntries([]);
      return;
    }
    if (command?.action === TerminalAction.ToggleTheme) toggleTheme();

    const output = command?.run
      ? command.run()
      : command
        ? []
        : [{ text: copy.terminal.notFound(name) }];
    nextId.current += 1;
    const id = nextId.current;
    setEntries((prev) => [...prev, { id, input, output }]);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    run(value);
    setValue("");
  };

  const onKeyDown = (event) => {
    if (event.key !== HISTORY_KEYS.up && event.key !== HISTORY_KEYS.down)
      return;
    event.preventDefault();
    const step = event.key === HISTORY_KEYS.up ? 1 : -1;
    const next = Math.min(history.length - 1, Math.max(-1, cursor + step));
    setCursor(next);
    setValue(next === -1 ? "" : history[next]);
  };

  return (
    <div className={styles.wrap}>
      <h3 className={styles.heading}>{copy.terminal.heading}</h3>
      <Window
        title={copy.terminal.title}
        icon={IconName.Terminal}
        bodyClassName={styles.body}
      >
        <div
          ref={logRef}
          className={styles.log}
          role="log"
          aria-live="polite"
          aria-label={copy.terminal.logLabel}
        >
          <p className={styles.hint}>{copy.terminal.hint}</p>
          {entries.map((entry) => (
            <div key={entry.id} className={styles.entry}>
              <Prompt user={PROMPT.guest} command={entry.input} />
              <div className={styles.output}>
                {entry.output.map((line) => (
                  <OutputLine key={line.text} line={line} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <form className={styles.form} onSubmit={onSubmit}>
          <label htmlFor={TERMINAL_INPUT_ID} className={Utility.visuallyHidden}>
            {copy.terminal.inputLabel}
          </label>
          <span className={styles.symbol} aria-hidden="true">
            {PROMPT.symbol}
          </span>
          <input
            id={TERMINAL_INPUT_ID}
            className={styles.input}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
          />
        </form>
      </Window>
    </div>
  );
}
