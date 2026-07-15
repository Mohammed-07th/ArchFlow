import { describe, it, expect } from 'vitest'
import * as projectService from '../services/projectService'

const OWNER = 'user-1'
const INTRUDER = 'user-2'

describe('createProject', () => {
  it('creates and persists a new project', () => {
    const project = projectService.createProject(OWNER, 'Payment System')
    expect(project.name).toBe('Payment System')
    expect(project.owner).toBe(OWNER)
    expect(project.nodes).toEqual([])
    expect(projectService.listProjects(OWNER)).toHaveLength(1)
  })

  it('rejects an empty project name', () => {
    expect(() => projectService.createProject(OWNER, '   ')).toThrow(/required/i)
  })
})

describe('renameProject', () => {
  it('renames a project and updates its timestamp', () => {
    const project = projectService.createProject(OWNER, 'Old Name')
    const renamed = projectService.renameProject(OWNER, project.id, 'New Name')
    expect(renamed.name).toBe('New Name')
    expect(new Date(renamed.updatedAt) >= new Date(project.updatedAt)).toBe(true)
  })
})

describe('saveProjectDiagram', () => {
  it('persists nodes and edges so they survive a reload', () => {
    const project = projectService.createProject(OWNER, 'Diagram')
    const nodes = [{ id: 'n1', type: 'arch', position: { x: 10, y: 20 }, data: { label: 'API' } }]
    const edges = [{ id: 'e1', source: 'n1', target: 'n1' }]

    projectService.saveProjectDiagram(OWNER, project.id, { nodes, edges })

    // Re-read from storage, simulating a page reload.
    const reloaded = projectService.getProject(OWNER, project.id)
    expect(reloaded.nodes).toEqual(nodes)
    expect(reloaded.edges).toEqual(edges)
  })
})

describe('deleteProject', () => {
  it('deletes an existing project', () => {
    const project = projectService.createProject(OWNER, 'Doomed')
    projectService.deleteProject(OWNER, project.id)
    expect(projectService.getProject(OWNER, project.id)).toBeNull()
    expect(projectService.listProjects(OWNER)).toHaveLength(0)
  })

  it('throws when the project does not exist', () => {
    expect(() => projectService.deleteProject(OWNER, 'nope')).toThrow(/not found/i)
  })
})

describe('ownership isolation', () => {
  it('does not list another user\'s projects', () => {
    projectService.createProject(OWNER, 'Mine')
    expect(projectService.listProjects(INTRUDER)).toHaveLength(0)
  })

  it('does not let a user read another user\'s project', () => {
    const project = projectService.createProject(OWNER, 'Private')
    expect(projectService.getProject(INTRUDER, project.id)).toBeNull()
  })

  it('does not let a user modify another user\'s project', () => {
    const project = projectService.createProject(OWNER, 'Private')
    expect(() =>
      projectService.saveProjectDiagram(INTRUDER, project.id, { nodes: [], edges: [] }),
    ).toThrow(/not found/i)
  })

  it('does not let a user delete another user\'s project', () => {
    const project = projectService.createProject(OWNER, 'Private')
    expect(() => projectService.deleteProject(INTRUDER, project.id)).toThrow(/not found/i)
    expect(projectService.getProject(OWNER, project.id)).not.toBeNull()
  })
})

describe('searchProjects', () => {
  it('finds projects by partial, case-insensitive name match', () => {
    projectService.createProject(OWNER, 'Payment System')
    projectService.createProject(OWNER, 'Chat App')

    const results = projectService.searchProjects(OWNER, 'pay')
    expect(results).toHaveLength(1)
    expect(results[0].name).toBe('Payment System')
  })

  it('returns all projects for an empty query', () => {
    projectService.createProject(OWNER, 'One')
    projectService.createProject(OWNER, 'Two')
    expect(projectService.searchProjects(OWNER, '')).toHaveLength(2)
  })

  it('returns an empty list when nothing matches', () => {
    projectService.createProject(OWNER, 'One')
    expect(projectService.searchProjects(OWNER, 'zzz')).toHaveLength(0)
  })
})
