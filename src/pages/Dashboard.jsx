import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiPlus, FiSearch } from 'react-icons/fi'
import Navbar from '../components/layout/Navbar'
import ProjectCard from '../components/dashboard/ProjectCard'
import ConfirmDialog from '../components/common/ConfirmDialog'
import { useAuthStore } from '../context/authStore'
import { toast } from '../context/toastStore'
import * as projectService from '../services/projectService'
import { validateProjectName } from '../utils/validation'

export default function Dashboard() {
  const session = useAuthStore((state) => state.session)
  const navigate = useNavigate()

  const [query, setQuery] = useState('')
  const [newName, setNewName] = useState('')
  const [nameError, setNameError] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)

  // Read fresh from storage on every render — deletes and creates
  // trigger a re-render, so the list always reflects storage.
  const projects = projectService.searchProjects(session.userId, query)

  function handleCreate(event) {
    event.preventDefault()
    const error = validateProjectName(newName)
    if (error) {
      setNameError(error)
      return
    }
    try {
      const project = projectService.createProject(session.userId, newName)
      toast('Project created.')
      navigate(`/builder/${project.id}`)
    } catch (creationError) {
      setNameError(creationError.message)
    }
  }

  function handleDelete() {
    try {
      projectService.deleteProject(session.userId, pendingDelete.id)
      toast('Project deleted.')
    } catch (error) {
      toast(error.message, 'error')
    }
    setPendingDelete(null)
  }

  return (
    <div className="dashboard-page">
      <Navbar />
      <main className="dashboard">
        <div className="dashboard-header">
          <h1>Your Projects</h1>
          <form className="create-form" onSubmit={handleCreate}>
            <div className="form-field">
              <label htmlFor="new-project-name" className="visually-hidden">
                New project name
              </label>
              <input
                id="new-project-name"
                type="text"
                placeholder="New project name"
                value={newName}
                onChange={(event) => {
                  setNewName(event.target.value)
                  setNameError(null)
                }}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? 'new-project-error' : undefined}
              />
              {nameError && (
                <p id="new-project-error" className="field-error" role="alert">
                  {nameError}
                </p>
              )}
            </div>
            <button type="submit" className="btn btn-primary" aria-label="Create project">
              <FiPlus aria-hidden="true" /> Create
            </button>
          </form>
        </div>

        <div className="search-bar">
          <FiSearch aria-hidden="true" />
          <label htmlFor="project-search" className="visually-hidden">
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            placeholder="Search projects…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        {projects.length === 0 ? (
          <p className="empty-state">
            {query ? 'No projects match your search.' : 'No projects yet — create your first one above.'}
          </p>
        ) : (
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={(id) => navigate(`/builder/${id}`)}
                onDelete={setPendingDelete}
              />
            ))}
          </div>
        )}
      </main>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete project"
        message={`Delete "${pendingDelete?.name}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
