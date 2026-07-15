import { describe, it, expect } from 'vitest'
import {
  validateUsername,
  validatePassword,
  validateProjectName,
  validateNodeLabel,
} from '../utils/validation'

describe('validateUsername', () => {
  it('rejects an empty username', () => {
    expect(validateUsername('')).toMatch(/required/i)
    expect(validateUsername('   ')).toMatch(/required/i)
  })

  it('rejects usernames that are too short', () => {
    expect(validateUsername('ab')).toMatch(/at least 3/i)
  })

  it('rejects usernames with invalid characters', () => {
    expect(validateUsername('bad name!')).toMatch(/letters, numbers/i)
    expect(validateUsername('<script>')).toMatch(/letters, numbers/i)
  })

  it('accepts a valid username', () => {
    expect(validateUsername('mohammed_1')).toBeNull()
  })
})

describe('validatePassword', () => {
  it('rejects an empty password', () => {
    expect(validatePassword('')).toMatch(/required/i)
  })

  it('rejects passwords shorter than the minimum length', () => {
    expect(validatePassword('short')).toMatch(/at least 8/i)
  })

  it('accepts a valid password', () => {
    expect(validatePassword('correct-horse-battery')).toBeNull()
  })
})

describe('validateProjectName', () => {
  it('rejects an empty project name', () => {
    expect(validateProjectName('')).toMatch(/required/i)
  })

  it('accepts a valid project name', () => {
    expect(validateProjectName('My Architecture')).toBeNull()
  })
})

describe('validateNodeLabel', () => {
  it('rejects an empty node label', () => {
    expect(validateNodeLabel('  ')).toMatch(/required/i)
  })

  it('accepts a valid node label', () => {
    expect(validateNodeLabel('API Gateway')).toBeNull()
  })
})
