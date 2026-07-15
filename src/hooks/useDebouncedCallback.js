import { useCallback, useEffect, useRef } from 'react'

/**
 * Returns a debounced wrapper around `callback`. The wrapper always
 * calls the latest callback, and any pending call is cancelled on unmount.
 */
export function useDebouncedCallback(callback, delayMs) {
  const callbackRef = useRef(callback)
  const timerRef = useRef(null)

  useEffect(() => {
    callbackRef.current = callback
  })

  useEffect(() => {
    const timer = timerRef
    return () => clearTimeout(timer.current)
  }, [])

  return useCallback(
    (...args) => {
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => callbackRef.current(...args), delayMs)
    },
    [delayMs],
  )
}
