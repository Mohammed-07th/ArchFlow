import { create } from 'zustand'
import * as authService from '../services/authService'

// Session state is hydrated from LocalStorage so a page refresh
// keeps the user logged in.
export const useAuthStore = create((set) => ({
  session: authService.getSession(),

  async register(username, password, confirmPassword) {
    const session = await authService.register(username, password, confirmPassword)
    set({ session })
    return session
  },

  async login(username, password) {
    const session = await authService.login(username, password)
    set({ session })
    return session
  },

  logout() {
    authService.logout()
    set({ session: null })
  },
}))
