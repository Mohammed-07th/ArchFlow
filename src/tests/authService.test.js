import { describe, it, expect } from 'vitest'
import * as authService from '../services/authService'
import { loadData } from '../storage/localStorage'

const USERNAME = 'mohammed'
const PASSWORD = 'super-secret-1'

describe('register', () => {
  it('registers a user with valid credentials and creates a session', async () => {
    const session = await authService.register(USERNAME, PASSWORD, PASSWORD)
    expect(session.username).toBe(USERNAME)
    expect(authService.getSession()).toEqual(session)
  })

  it('rejects an empty username', async () => {
    await expect(authService.register('', PASSWORD, PASSWORD)).rejects.toThrow(/required/i)
  })

  it('rejects an empty password', async () => {
    await expect(authService.register(USERNAME, '', '')).rejects.toThrow(/required/i)
  })

  it('rejects a password below the minimum length', async () => {
    await expect(authService.register(USERNAME, 'short', 'short')).rejects.toThrow(/at least 8/i)
  })

  it('rejects mismatched password confirmation', async () => {
    await expect(authService.register(USERNAME, PASSWORD, 'different-pw')).rejects.toThrow(
      /do not match/i,
    )
  })

  it('rejects duplicate usernames (case-insensitive)', async () => {
    await authService.register(USERNAME, PASSWORD, PASSWORD)
    await expect(authService.register('MOHAMMED', PASSWORD, PASSWORD)).rejects.toThrow(
      /already taken/i,
    )
  })

  it('hashes the password before storing it', async () => {
    await authService.register(USERNAME, PASSWORD, PASSWORD)
    const users = loadData('users', [])
    expect(users).toHaveLength(1)
    expect(users[0].passwordHash).toBeDefined()
    expect(users[0].passwordHash).not.toContain(PASSWORD)
    expect(users[0].passwordHash).toMatch(/^\$2[aby]\$/) // bcrypt hash format
    expect(users[0].password).toBeUndefined()
  })

  it('never stores the plain-text password anywhere in storage', async () => {
    await authService.register(USERNAME, PASSWORD, PASSWORD)
    const everything = Array.from({ length: window.localStorage.length }, (_, index) =>
      window.localStorage.getItem(window.localStorage.key(index)),
    ).join('')
    expect(everything).not.toContain(PASSWORD)
  })
})

describe('login', () => {
  it('accepts valid credentials and creates a session', async () => {
    await authService.register(USERNAME, PASSWORD, PASSWORD)
    authService.logout()

    const session = await authService.login(USERNAME, PASSWORD)
    expect(session.username).toBe(USERNAME)
    expect(authService.getSession()).not.toBeNull()
  })

  it('rejects a wrong password', async () => {
    await authService.register(USERNAME, PASSWORD, PASSWORD)
    authService.logout()
    await expect(authService.login(USERNAME, 'wrong-password-1')).rejects.toThrow(/invalid/i)
  })

  it('rejects an unknown username', async () => {
    await expect(authService.login('nobody', PASSWORD)).rejects.toThrow(/invalid/i)
  })

  it('does not put the password hash in the session', async () => {
    await authService.register(USERNAME, PASSWORD, PASSWORD)
    const session = authService.getSession()
    expect(session.passwordHash).toBeUndefined()
    expect(JSON.stringify(session)).not.toMatch(/\$2[aby]\$/)
  })
})

describe('logout', () => {
  it('clears the session', async () => {
    await authService.register(USERNAME, PASSWORD, PASSWORD)
    expect(authService.getSession()).not.toBeNull()

    authService.logout()
    expect(authService.getSession()).toBeNull()
  })
})
