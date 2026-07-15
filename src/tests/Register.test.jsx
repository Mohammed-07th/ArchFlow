import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import * as authService from '../services/authService'

function renderRegister() {
  return render(
    <MemoryRouter initialEntries={['/register']}>
      <App />
    </MemoryRouter>,
  )
}

async function fillAndSubmit(user, { username, password, confirm }) {
  if (username) await user.type(screen.getByLabelText(/username/i), username)
  if (password) await user.type(screen.getByLabelText(/^password$/i), password)
  if (confirm) await user.type(screen.getByLabelText(/confirm password/i), confirm)
  await user.click(screen.getByRole('button', { name: /create account/i }))
}

describe('Register page', () => {
  it('shows validation errors for empty fields', async () => {
    const user = userEvent.setup()
    renderRegister()

    await user.click(screen.getByRole('button', { name: /create account/i }))

    expect(screen.getByText(/username is required/i)).toBeInTheDocument()
    expect(screen.getByText(/password is required/i)).toBeInTheDocument()
  })

  it('rejects a password that is too short', async () => {
    const user = userEvent.setup()
    renderRegister()

    await fillAndSubmit(user, { username: 'mohammed', password: 'short', confirm: 'short' })

    expect(screen.getByText(/at least 8 characters/i)).toBeInTheDocument()
  })

  it('rejects mismatched passwords', async () => {
    const user = userEvent.setup()
    renderRegister()

    await fillAndSubmit(user, {
      username: 'mohammed',
      password: 'super-secret-1',
      confirm: 'different-secret',
    })

    expect(screen.getByText(/do not match/i)).toBeInTheDocument()
  })

  it('rejects a duplicate username', async () => {
    await authService.register('mohammed', 'super-secret-1', 'super-secret-1')
    authService.logout()

    const user = userEvent.setup()
    renderRegister()

    await fillAndSubmit(user, {
      username: 'mohammed',
      password: 'super-secret-1',
      confirm: 'super-secret-1',
    })

    expect(await screen.findByText(/already taken/i)).toBeInTheDocument()
  })

  it('registers a new user and shows the dashboard', async () => {
    const user = userEvent.setup()
    renderRegister()

    await fillAndSubmit(user, {
      username: 'newuser',
      password: 'super-secret-1',
      confirm: 'super-secret-1',
    })

    expect(await screen.findByText(/your projects/i)).toBeInTheDocument()
    expect(authService.getSession()?.username).toBe('newuser')
  })
})
