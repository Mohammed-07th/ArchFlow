import { useCallback } from 'react'
import ReactFlow, { Background, Controls, MiniMap, useReactFlow } from 'reactflow'
import 'reactflow/dist/style.css'
import ArchNode from '../nodes/ArchNode'
import { DRAG_MIME_TYPE } from '../nodes/nodeCatalog'

const nodeTypes = { arch: ArchNode }

/**
 * The React Flow canvas: rendering, drag-and-drop from the sidebar,
 * zoom/pan, minimap, and background grid.
 */
export default function FlowCanvas({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onSelectionChange,
  onDropNode,
  canvasRef,
  defaultEdgeOptions,
}) {
  const { screenToFlowPosition } = useReactFlow()

  const handleDrop = useCallback(
    (event) => {
      event.preventDefault()
      const kind = event.dataTransfer.getData(DRAG_MIME_TYPE)
      if (!kind) return
      const position = screenToFlowPosition({ x: event.clientX, y: event.clientY })
      onDropNode(kind, position)
    },
    [screenToFlowPosition, onDropNode],
  )

  const handleDragOver = useCallback((event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  return (
    <div className="builder-canvas" ref={canvasRef} onDrop={handleDrop} onDragOver={handleDragOver}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onSelectionChange={onSelectionChange}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        deleteKeyCode={['Backspace', 'Delete']}
        fitView
      >
        <Background gap={16} />
        <MiniMap pannable zoomable />
        <Controls />
      </ReactFlow>
    </div>
  )
}
