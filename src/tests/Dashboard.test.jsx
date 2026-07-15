import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import * as authService from '../services/authService'
import * as projectService from '../services/projectService'
import { useAuthStore } from '../context/authStore'

let session

beforeEach(async () => {
  session = await authService.register('mohammed', 'super-secret-1', 'super-secret-1')
  useAuthStore.setState({ session })
})

function renderDashboard() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  )
}

describe('Dashboard', () => {
  it('lists the user\'s projects', () => {
    projectService.createProject(session.userId, 'Payment System')
    renderDashboard()
    expect(screen.getByText('Payment System')).toBeInTheDocument()
  })

  it('shows an empty state when there are no projects', () => {
    renderDashboard()
    expect(screen.getByText(/no projects yet/i)).toBeInTheDocument()
  })

  it('rejects creating a project with an empty name', async () => {
    const user = userEvent.setup()
    renderDashboard()

    await user.click(screen.getByRole('button', { name: /create project/i }))

    expect(screen.getByText(/project name is required/i)).toBeInTheDocument()
    expect(projectService.listProjects(session.userId)).toHaveLength(0)
  })

  it('creates a project from the form', async () => {
    const user = userEvent.setup()
    renderDashboard()

    await user.type(screen.getByLabelText(/new project name/i), 'Chat App')
    await user.click(screen.getByRole('button', { name: /create project/i }))

    expect(projectService.listProjects(session.userId)).toHaveLength(1)
  })

  it('filters projects with the search box', async () => {
    projectService.createProject(session.userId, 'Payment System')
    projectService.createProject(session.userId, 'Chat App')

    const user = userEvent.setup()
    renderDashboard()

    await user.type(screen.getByLabelText(/search projects/i), 'chat')

    expect(screen.getByText('Chat App')).toBeInTheDocument()
    expect(screen.queryByText('Payment System')).not.toBeInTheDocument()
  })

  it('deletes a project after confirmation', async () => {
    projectService.createProject(session.userId, 'Doomed Project')

    const user = userEvent.setup()
    renderDashboard()

    await user.click(screen.getByRole('button', { name: /delete doomed project/i }))
    await user.click(screen.getByRole('button', { name: /^delete$/i }))

    expect(projectService.listProjects(session.userId)).toHaveLength(0)
    expect(screen.queryByText('Doomed Project')).not.toBeInTheDocument()
  })

  it('renders HTML in project names as plain text (XSS safety)', () => {
    const payload = '<script>alert("XSS")</script>'
    projectService.createProject(session.userId, payload)
    renderDashboard()

    // The payload is displayed literally and never parsed as HTML.
    expect(screen.getByText(payload)).toBeInTheDocument()
    expect(document.body.querySelector('script')).toBeNull()
  })
})
