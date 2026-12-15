import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import Panel from "@/components/ui/Panel";
import TextLink from "@/components/ui/TextLink";
import {
  IconName,
  RADIO_HISTORY_LIMIT,
  RADIO_INPUT_ID,
  RadioAction,
  Theme,
  Utility,
} from "@/constants";
import { copy } from "@/data";
import { findCall } from "@/data/radio";
import { useTheme } from "@/hooks";
import { cx } from "@/utils";
import styles from "./TeamRadio.module.css";

const HISTORY_KEYS = { up: "ArrowUp", down: "ArrowDown" };

function ReplyLine({ line }) {
  if (!line.href) return <p>{line.text}</p>;
  return (
    <p>
      <TextLink href={line.href} download={line.download} variant="reveal">
        {line.text}
      </TextLink>
    </p>
  );
}

/** A small console styled as team radio. Calls and replies come from data/radio.js. */
export default function TeamRadio() {
  const [entries, setEntries] = useState([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const { setTheme } = useTheme();
  const logRef = useRef(null);
  const nextId = useRef(0);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [entries]);

  const send = (raw) => {
    const input = raw.trim();
    if (!input) return;
    const call = findCall(input);

    setHistory((prev) => [input, ...prev].slice(0, RADIO_HISTORY_LIMIT));
    setCursor(-1);

    if (call?.action === RadioAction.Clear) {
      setEntries([]);
      return;
    }
    if (call?.action === RadioAction.Day) setTheme(Theme.Light);
    if (call?.action === RadioAction.Night) setTheme(Theme.Dark);

    const reply = call ? call.run() : [{ text: copy.radio.notFound(input) }];
    nextId.current += 1;
    const id = nextId.current;
    setEntries((prev) => [...prev, { id, input, reply, missed: !call }]);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    send(value);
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
      <h3 className={styles.heading}>{copy.radio.heading}</h3>
      <Panel
        title={copy.radio.title}
        icon={IconName.Headset}
        bodyClassName={styles.body}
      >
        <div
          ref={logRef}
          className={styles.log}
          role="log"
          aria-live="polite"
          aria-label={copy.radio.logLabel}
        >
          <p className={styles.hint}>{copy.radio.hint}</p>
          {entries.map((entry) => (
            <div key={entry.id} className={styles.entry}>
              <p className={styles.message}>
                <span className={cx(Utility.meta, styles.speaker, styles.you)}>
                  {copy.radio.you}
                </span>
                {entry.input}
              </p>
              <div className={styles.message}>
                <span className={cx(Utility.meta, styles.speaker, styles.pit)}>
                  {copy.radio.pit}
                </span>
                <div className={entry.missed ? styles.missed : styles.reply}>
                  {entry.reply.map((line) => (
                    <ReplyLine key={line.text} line={line} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <form className={styles.form} onSubmit={onSubmit}>
          <label htmlFor={RADIO_INPUT_ID} className={Utility.visuallyHidden}>
            {copy.radio.inputLabel}
          </label>
          <Icon name={IconName.Headset} className={styles.mic} />
          <input
            id={RADIO_INPUT_ID}
            className={styles.input}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
          />
        </form>
      </Panel>
    </div>
  );
}
