import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import * as authService from '../services/authService'

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Login page', () => {
  it('renders username and password fields', () => {
    renderAt('/login')
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument()
  })

  it('shows validation errors when fields are empty', async () => {
    const user = userEvent.setup()
    renderAt('/login')

    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(screen.getByText(/username is required/i)).toBeInTheDocument()
    expect(screen.getByText(/password is required/i)).toBeInTheDocument()
  })

  it('shows an error for invalid credentials', async () => {
    const user = userEvent.setup()
    renderAt('/login')

    await user.type(screen.getByLabelText(/username/i), 'ghost')
    await user.type(screen.getByLabelText(/^password$/i), 'wrong-password')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(await screen.findByText(/invalid username or password/i)).toBeInTheDocument()
  })

  it('logs in with valid credentials and shows the dashboard', async () => {
    await authService.register('mohammed', 'super-secret-1', 'super-secret-1')
    authService.logout()

    const user = userEvent.setup()
    renderAt('/login')

    await user.type(screen.getByLabelText(/username/i), 'mohammed')
    await user.type(screen.getByLabelText(/^password$/i), 'super-secret-1')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(await screen.findByText(/your projects/i)).toBeInTheDocument()
  })

  it('toggles password visibility', async () => {
    const user = userEvent.setup()
    renderAt('/login')

    const passwordInput = screen.getByLabelText(/^password$/i)
    expect(passwordInput).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: /show password/i }))
    expect(passwordInput).toHaveAttribute('type', 'text')
  })
})

describe('route protection', () => {
  it('redirects guests from the dashboard to the login page', () => {
    renderAt('/')
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('redirects guests from the builder to the login page', () => {
    renderAt('/builder/some-project-id')
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })
})
