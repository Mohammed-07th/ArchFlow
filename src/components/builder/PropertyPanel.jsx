import { FiTrash2 } from 'react-icons/fi'
import { NODE_COLORS } from '../nodes/nodeCatalog'
import { validateNodeLabel } from '../../utils/validation'

/**
 * Edit panel for the selected node.
 * Props: node, onChange(id, dataChanges), onDelete(id).
 */
export default function PropertyPanel({ node, onChange, onDelete }) {
  if (!node) {
    return (
      <aside className="property-panel" aria-label="Node properties">
        <p className="panel-empty">Select a node to edit its properties.</p>
      </aside>
    )
  }

  const labelError = validateNodeLabel(node.data.label)

  return (
    <aside className="property-panel" aria-label="Node properties">
      <h2>Node Properties</h2>

      <div className="form-field">
        <label htmlFor="node-label">Name</label>
        <input
          id="node-label"
          type="text"
          value={node.data.label}
          onChange={(event) => onChange(node.id, { label: event.target.value })}
          aria-invalid={Boolean(labelError)}
          aria-describedby={labelError ? 'node-label-error' : undefined}
        />
        {labelError && (
          <p id="node-label-error" className="field-error" role="alert">
            {labelError}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="node-description">Description</label>
        <textarea
          id="node-description"
          rows={3}
          value={node.data.description}
          onChange={(event) => onChange(node.id, { description: event.target.value })}
        />
      </div>

      <fieldset className="color-picker">
        <legend>Color</legend>
        <div className="color-swatches">
          {NODE_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className={`color-swatch${node.data.color === color ? ' color-swatch-active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => onChange(node.id, { color })}
              aria-label={`Set color ${color}`}
              aria-pressed={node.data.color === color}
            />
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        className="btn btn-danger btn-block"
        onClick={() => onDelete(node.id)}
        aria-label="Delete node"
      >
        <FiTrash2 aria-hidden="true" /> Delete Node
      </button>
    </aside>
  )
}
