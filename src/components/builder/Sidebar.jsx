import { NODE_CATALOG, DRAG_MIME_TYPE } from '../nodes/nodeCatalog'

/** Palette of draggable architecture components. Props: onAdd(kind). */
export default function Sidebar({ onAdd }) {
  function handleDragStart(event, kind) {
    event.dataTransfer.setData(DRAG_MIME_TYPE, kind)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <aside className="builder-sidebar" aria-label="Component palette">
      <h2>Components</h2>
      <p className="sidebar-hint">Drag onto the canvas, or press Enter to add.</p>
      <ul className="sidebar-list">
        {NODE_CATALOG.map(({ kind, label, color, icon: Icon }) => (
          <li key={kind}>
            <button
              type="button"
              className="sidebar-item"
              draggable
              onDragStart={(event) => handleDragStart(event, kind)}
              onClick={() => onAdd(kind)}
              aria-label={`Add ${label} node`}
            >
              <span className="sidebar-item-icon" style={{ backgroundColor: color }}>
                <Icon aria-hidden="true" />
              </span>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
