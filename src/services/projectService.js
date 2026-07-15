import { v4 as uuidv4 } from 'uuid'
import { loadData, saveData } from '../storage/localStorage'
import { validateProjectName } from '../utils/validation'

const PROJECTS_KEY = 'projects'

function loadProjects() {
  const projects = loadData(PROJECTS_KEY, [])
  return Array.isArray(projects) ? projects : []
}

function saveProjects(projects) {
  saveData(PROJECTS_KEY, projects)
}

// Every operation is scoped to ownerId so one user can never read or
// modify another user's projects.
function findOwned(projects, ownerId, projectId) {
  return projects.find((p) => p.id === projectId && p.owner === ownerId)
}

export function listProjects(ownerId) {
  return loadProjects()
    .filter((p) => p.owner === ownerId)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
}

export function searchProjects(ownerId, query) {
  const term = (query ?? '').trim().toLowerCase()
  const projects = listProjects(ownerId)
  if (!term) return projects
  return projects.filter((p) => p.name.toLowerCase().includes(term))
}

export function getProject(ownerId, projectId) {
  return findOwned(loadProjects(), ownerId, projectId) ?? null
}

export function createProject(ownerId, name) {
  const nameError = validateProjectName(name)
  if (nameError) throw new Error(nameError)

  const now = new Date().toISOString()
  const project = {
    id: uuidv4(),
    name: name.trim(),
    owner: ownerId,
    createdAt: now,
    updatedAt: now,
    nodes: [],
    edges: [],
  }
  saveProjects([...loadProjects(), project])
  return project
}

export function renameProject(ownerId, projectId, name) {
  const nameError = validateProjectName(name)
  if (nameError) throw new Error(nameError)
  return updateOwned(ownerId, projectId, { name: name.trim() })
}

export function saveProjectDiagram(ownerId, projectId, { nodes, edges }) {
  return updateOwned(ownerId, projectId, { nodes, edges })
}

export function deleteProject(ownerId, projectId) {
  const projects = loadProjects()
  if (!findOwned(projects, ownerId, projectId)) {
    throw new Error('Project not found.')
  }
  saveProjects(projects.filter((p) => p.id !== projectId))
}

function updateOwned(ownerId, projectId, changes) {
  const projects = loadProjects()
  const project = findOwned(projects, ownerId, projectId)
  if (!project) throw new Error('Project not found.')

  const updated = { ...project, ...changes, updatedAt: new Date().toISOString() }
  saveProjects(projects.map((p) => (p.id === projectId ? updated : p)))
  return updated
}
