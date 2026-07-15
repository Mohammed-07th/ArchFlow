import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { loadData, saveData, removeData } from '../storage/localStorage'
import { validateUsername, validatePassword } from '../utils/validation'

const USERS_KEY = 'users'
const SESSION_KEY = 'session'
const SALT_ROUNDS = 10

function loadUsers() {
  const users = loadData(USERS_KEY, [])
  return Array.isArray(users) ? users : []
}

function findUser(users, username) {
  const target = (username ?? '').trim().toLowerCase()
  return users.find((user) => user.username.toLowerCase() === target)
}

// The session deliberately holds only the user id and username —
// never the password hash. See SECURITY_REVIEW.md.
function createSession(user) {
  const session = { userId: user.id, username: user.username }
  saveData(SESSION_KEY, session)
  return session
}

export async function register(username, password, confirmPassword) {
  const usernameError = validateUsername(username)
  if (usernameError) throw new Error(usernameError)

  const passwordError = validatePassword(password)
  if (passwordError) throw new Error(passwordError)

  if (password !== confirmPassword) {
    throw new Error('Passwords do not match.')
  }

  const users = loadUsers()
  if (findUser(users, username)) {
    throw new Error('Username is already taken.')
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
  const user = {
    id: uuidv4(),
    username: username.trim(),
    passwordHash,
    createdAt: new Date().toISOString(),
  }
  saveData(USERS_KEY, [...users, user])
  return createSession(user)
}

export async function login(username, password) {
  const users = loadUsers()
  const user = findUser(users, username)
  // Same error for unknown user and wrong password, so the form
  // does not reveal which usernames exist.
  const invalid = new Error('Invalid username or password.')
  if (!user) throw invalid

  const matches = await bcrypt.compare(password ?? '', user.passwordHash)
  if (!matches) throw invalid

  return createSession(user)
}

export function logout() {
  removeData(SESSION_KEY)
}

export function getSession() {
  const session = loadData(SESSION_KEY, null)
  if (!session || typeof session.userId !== 'string') return null
  return session
}
