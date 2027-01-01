/** What the museum remembers on this device for one visit. */
export function recall(key: string) {
  try {
    return sessionStorage.getItem(`unfold:${key}`);
  } catch {
    // Storage can be blocked. Everything still works, without memory.
    return null;
  }
}

export function remember(key: string, value: string) {
  try {
    sessionStorage.setItem(`unfold:${key}`, value);
  } catch {
    // See above.
  }
}
