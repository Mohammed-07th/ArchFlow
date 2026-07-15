const USERNAME_PATTERN = /^[a-zA-Z0-9_]+$/

export const USERNAME_MIN_LENGTH = 3
export const USERNAME_MAX_LENGTH = 20
export const PASSWORD_MIN_LENGTH = 8
export const NAME_MAX_LENGTH = 60

/** Returns an error message string, or null when the username is valid. */
export function validateUsername(username) {
  const value = (username ?? '').trim()
  if (!value) return 'Username is required.'
  if (value.length < USERNAME_MIN_LENGTH) {
    return `Username must be at least ${USERNAME_MIN_LENGTH} characters.`
  }
  if (value.length > USERNAME_MAX_LENGTH) {
    return `Username must be at most ${USERNAME_MAX_LENGTH} characters.`
  }
  if (!USERNAME_PATTERN.test(value)) {
    return 'Username may only contain letters, numbers, and underscores.'
  }
  return null
}

/** Returns an error message string, or null when the password is valid. */
export function validatePassword(password) {
  if (!password) return 'Password is required.'
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`
  }
  return null
}

/** Returns an error message string, or null when the project name is valid. */
export function validateProjectName(name) {
  const value = (name ?? '').trim()
  if (!value) return 'Project name is required.'
  if (value.length > NAME_MAX_LENGTH) {
    return `Project name must be at most ${NAME_MAX_LENGTH} characters.`
  }
  return null
}

/** Returns an error message string, or null when the node label is valid. */
export function validateNodeLabel(label) {
  const value = (label ?? '').trim()
  if (!value) return 'Node label is required.'
  if (value.length > NAME_MAX_LENGTH) {
    return `Node label must be at most ${NAME_MAX_LENGTH} characters.`
  }
  return null
}
