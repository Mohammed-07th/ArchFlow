import '@testing-library/jest-dom/vitest'
import { beforeEach } from 'vitest'
import { useAuthStore } from '../context/authStore'

// Node's experimental built-in `localStorage` global shadows jsdom's
// implementation and is unusable in tests, so provide an in-memory
// Storage shim when no working localStorage is available.
function hasWorkingStorage() {
  try {
    window.localStorage.setItem('__probe__', '1')
    window.localStorage.removeItem('__probe__')
    return true
  } catch {
    return false
  }
}

function createStorageShim() {
  const store = new Map()
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(String(key), String(value)),
    removeItem: (key) => store.delete(String(key)),
    clear: () => store.clear(),
    key: (index) => [...store.keys()][index] ?? null,
    get length() {
      return store.size
    },
  }
}

if (!hasWorkingStorage()) {
  Object.defineProperty(window, 'localStorage', {
    value: createStorageShim(),
    configurable: true,
  })
}

// jsdom does not implement ResizeObserver, which React Flow requires.
if (typeof window.ResizeObserver === 'undefined') {
  window.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
}

// Each test starts with a clean storage and a logged-out auth store.
beforeEach(() => {
  window.localStorage.clear()
  useAuthStore.setState({ session: null })
})
