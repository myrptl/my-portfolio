/** Prompt shown in section headings and the interactive terminal. */
export const PROMPT = Object.freeze({
  user: "mayur",
  guest: "guest",
  host: "portfolio",
  path: "~",
  symbol: "$",
});

/** Special effects a terminal command can ask for, instead of printing output. */
export const TerminalAction = Object.freeze({
  Clear: "clear",
  ToggleTheme: "toggle-theme",
});

export const TERMINAL_HISTORY_LIMIT = 30;
export const TERMINAL_INPUT_ID = "terminal-input";
