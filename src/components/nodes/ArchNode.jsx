import { memo } from 'react'
import { Handle, Position } from 'reactflow'
import { getCatalogEntry } from './nodeCatalog'

/** Custom React Flow node for an architecture component. */
function ArchNode({ data, selected }) {
  const entry = getCatalogEntry(data.kind)
  const Icon = entry.icon

  return (
    <div
      className={`arch-node${selected ? ' arch-node-selected' : ''}`}
      style={{ borderColor: data.color }}
    >
      <Handle type="target" position={Position.Left} />
      <div className="arch-node-icon" style={{ backgroundColor: data.color }}>
        <Icon aria-hidden="true" />
      </div>
      <div className="arch-node-text">
        <span className="arch-node-label">{data.label}</span>
        {data.description && <span className="arch-node-description">{data.description}</span>}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  )
}

export default memo(ArchNode)
