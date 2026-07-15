import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'

const TOAST_DURATION_MS = 3000

export const useToastStore = create((set) => ({
  toasts: [],

  addToast(message, type = 'success') {
    const id = uuidv4()
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }))
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
    }, TOAST_DURATION_MS)
  },
}))

/** Convenience helper so non-component code can raise a toast. */
export function toast(message, type = 'success') {
  useToastStore.getState().addToast(message, type)
}
