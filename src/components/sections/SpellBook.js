import { useEffect, useRef, useState } from "react";
import Folio from "@/components/ui/Folio";
import Icon from "@/components/ui/Icon";
import TextLink from "@/components/ui/TextLink";
import {
  IconName,
  SPELL_HISTORY_LIMIT,
  SPELL_INPUT_ID,
  SpellAction,
  Theme,
  Utility,
} from "@/constants";
import { copy, houses, housesById } from "@/data";
import { findSpell } from "@/data/spells";
import { useHouse, useTheme } from "@/hooks";
import styles from "./SpellBook.module.css";

/** The Sorting Hat never keeps you where you are. */
function pickOtherHouse(current) {
  const options = houses.filter((option) => option.id !== current);
  return options[Math.floor(Math.random() * options.length)].id;
}

const HISTORY_KEYS = { up: "ArrowUp", down: "ArrowDown" };

function ResultLine({ line }) {
  if (!line.href) return <p>{line.text}</p>;
  return (
    <p>
      <TextLink href={line.href} download={line.download} variant="reveal">
        {line.text}
      </TextLink>
    </p>
  );
}

/** A small console that answers spells. Spells and their answers come from data/spells.js. */
export default function SpellBook() {
  const [entries, setEntries] = useState([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const { setTheme } = useTheme();
  const { house, setHouse } = useHouse();
  const logRef = useRef(null);
  const nextId = useRef(0);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [entries]);

  const cast = (raw) => {
    const input = raw.trim();
    if (!input) return;
    const spell = findSpell(input);

    setHistory((prev) => [input, ...prev].slice(0, SPELL_HISTORY_LIMIT));
    setCursor(-1);

    if (spell?.action === SpellAction.Clear) {
      setEntries([]);
      return;
    }
    if (spell?.action === SpellAction.Light) setTheme(Theme.Light);
    if (spell?.action === SpellAction.Dark) setTheme(Theme.Dark);

    let context = {};
    if (spell?.action === SpellAction.House) {
      const chosen = spell.house ?? pickOtherHouse(house);
      setHouse(chosen);
      context = { house: housesById[chosen] };
    }

    const output = spell
      ? spell.run(context)
      : [{ text: copy.spellbook.notFound(input) }];
    nextId.current += 1;
    const id = nextId.current;
    setEntries((prev) => [...prev, { id, input, output, failed: !spell }]);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    cast(value);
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
      <h3 className={styles.heading}>{copy.spellbook.heading}</h3>
      <Folio
        title={copy.spellbook.title}
        icon={IconName.Wand}
        bodyClassName={styles.body}
      >
        <div
          ref={logRef}
          className={styles.log}
          role="log"
          aria-live="polite"
          aria-label={copy.spellbook.logLabel}
        >
          <p className={styles.hint}>{copy.spellbook.hint}</p>
          {entries.map((entry) => (
            <div key={entry.id} className={styles.entry}>
              <p className={styles.cast}>
                <Icon name={IconName.Wand} />
                {entry.input}
              </p>
              <div className={entry.failed ? styles.fizzle : styles.result}>
                {entry.output.map((line) => (
                  <ResultLine key={line.text} line={line} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <form className={styles.form} onSubmit={onSubmit}>
          <label htmlFor={SPELL_INPUT_ID} className={Utility.visuallyHidden}>
            {copy.spellbook.inputLabel}
          </label>
          <Icon name={IconName.Bolt} className={styles.bolt} />
          <input
            id={SPELL_INPUT_ID}
            className={styles.input}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
          />
        </form>
      </Folio>
    </div>
  );
}
