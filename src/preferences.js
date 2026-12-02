// Remembers which exercise the history is filtered to, so the choice survives a page refresh.
// Like WorkoutRepository, it only needs a "storage" object with getItem and setItem, so tests
// can pass a fake instead of localStorage. (Dependency Inversion)

export const FILTER_KEY = "fitnessLog.filter";

// Returns the saved exercise key, or "" (all exercises) when nothing usable is saved.
export function loadFilter(storage) {
  try {
    const value = storage.getItem(FILTER_KEY);
    return typeof value === "string" ? value : "";
  } catch (err) {
    return "";
  }
}

// Saves the exercise key ("" means all exercises). Returns true if it was saved.
export function saveFilter(storage, key) {
  try {
    storage.setItem(FILTER_KEY, key);
    return true;
  } catch (err) {
    return false;
  }
}
