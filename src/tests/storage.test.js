import { describe, it, expect } from 'vitest'
import { loadData, saveData, removeData } from '../storage/localStorage'

describe('localStorage wrapper', () => {
  it('saves and reloads a value', () => {
    saveData('example', { hello: 'world' })
    expect(loadData('example', null)).toEqual({ hello: 'world' })
  })

  it('returns the fallback when the key is missing', () => {
    expect(loadData('missing', [])).toEqual([])
  })

  it('handles corrupted data gracefully', () => {
    window.localStorage.setItem('archflow_broken', '{not valid json!!!')
    expect(loadData('broken', 'fallback')).toBe('fallback')
  })

  it('removes a stored value', () => {
    saveData('gone', 42)
    removeData('gone')
    expect(loadData('gone', null)).toBeNull()
  })
})
