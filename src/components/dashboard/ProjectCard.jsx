import { FiTrash2, FiExternalLink } from 'react-icons/fi'

/**
 * One project in the dashboard grid.
 * Props: project, onOpen(id), onDelete(project).
 */
export default function ProjectCard({ project, onOpen, onDelete }) {
  const updated = new Date(project.updatedAt).toLocaleString()

  return (
    <article className="project-card">
      <button
        type="button"
        className="project-card-body"
        onClick={() => onOpen(project.id)}
        aria-label={`Open project ${project.name}`}
      >
        <h3>{project.name}</h3>
        <p className="project-meta">
          {project.nodes.length} node{project.nodes.length === 1 ? '' : 's'} · updated {updated}
        </p>
      </button>
      <div className="project-card-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={() => onOpen(project.id)}
          aria-label={`Open ${project.name}`}
          title="Open"
        >
          <FiExternalLink aria-hidden="true" />
        </button>
        <button
          type="button"
          className="icon-btn icon-btn-danger"
          onClick={() => onDelete(project)}
          aria-label={`Delete ${project.name}`}
          title="Delete"
        >
          <FiTrash2 aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
