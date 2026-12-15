/** localStorage can throw (private mode, disabled storage), so every access is guarded. */
export function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Not persisting the choice is acceptable.
  }
}
