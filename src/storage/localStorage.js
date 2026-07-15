// Thin wrapper around window.localStorage.
// Every read is guarded so corrupted or missing data degrades to a
// fallback value instead of crashing the app.

const PREFIX = 'archflow_'

export function loadData(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    // Corrupted JSON or storage access denied — fail soft.
    return fallback
  }
}

export function saveData(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    // Storage full or unavailable.
    return false
  }
}

export function removeData(key) {
  try {
    window.localStorage.removeItem(PREFIX + key)
  } catch {
    // Ignore — nothing to remove or storage unavailable.
  }
}
