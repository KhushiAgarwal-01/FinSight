const STORAGE_KEY = 'FinSight-app-state-v1'

function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

export function loadPersistedState() {
  if (typeof localStorage === 'undefined') return null
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  const data = safeParse(raw)
  if (!data || typeof data !== 'object') return null
  return data
}

export function savePersistedState(partial) {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(partial))
  } catch {
    /* quota / private mode */
  }
}

export function applyDarkClass(isDark) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('dark', Boolean(isDark))
}
