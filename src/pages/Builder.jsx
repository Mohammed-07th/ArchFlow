import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  addEdge,
  MarkerType,
} from 'reactflow'
import { v4 as uuidv4 } from 'uuid'
import Toolbar from '../components/builder/Toolbar'
import Sidebar from '../components/builder/Sidebar'
import FlowCanvas from '../components/builder/FlowCanvas'
import PropertyPanel from '../components/builder/PropertyPanel'
import { useAuthStore } from '../context/authStore'
import { toast } from '../context/toastStore'
import * as projectService from '../services/projectService'
import { exportPng, exportJson } from '../utils/exporters'
import { getCatalogEntry } from '../components/nodes/nodeCatalog'
import { useDebouncedCallback } from '../hooks/useDebouncedCallback'

const AUTOSAVE_DELAY_MS = 600
const DEFAULT_EDGE_OPTIONS = { markerEnd: { type: MarkerType.ArrowClosed } }

export default function Builder() {
  return (
    <ReactFlowProvider>
      <BuilderContent />
    </ReactFlowProvider>
  )
}

function BuilderContent() {
  const { projectId } = useParams()
  const session = useAuthStore((state) => state.session)
  const navigate = useNavigate()
  const canvasRef = useRef(null)

  const [project] = useState(() => projectService.getProject(session.userId, projectId))
  const [nodes, setNodes, onNodesChange] = useNodesState(project?.nodes ?? [])
  const [edges, setEdges, onEdgesChange] = useEdgesState(project?.edges ?? [])
  const [selectedNodeId, setSelectedNodeId] = useState(null)
  const [saveState, setSaveState] = useState('saved')

  useEffect(() => {
    if (!project) {
      toast('Project not found.', 'error')
      navigate('/', { replace: true })
    }
  }, [project, navigate])

  const persist = useDebouncedCallback((nextNodes, nextEdges) => {
    try {
      projectService.saveProjectDiagram(session.userId, projectId, {
        nodes: nextNodes,
        edges: nextEdges,
      })
      setSaveState('saved')
    } catch {
      toast('Could not save the project.', 'error')
    }
  }, AUTOSAVE_DELAY_MS)

  // Autosave every change to nodes or edges. The "saving" indicator is
  // set in the event handlers below, not here, so this effect only
  // schedules the debounced write.
  useEffect(() => {
    if (!project) return
    persist(nodes, edges)
  }, [nodes, edges, project, persist])

  const markDirty = useCallback(() => setSaveState('saving'), [])

  const handleNodesChange = useCallback(
    (changes) => {
      if (changes.some((change) => change.type !== 'select')) markDirty()
      onNodesChange(changes)
    },
    [onNodesChange, markDirty],
  )

  const handleEdgesChange = useCallback(
    (changes) => {
      if (changes.some((change) => change.type !== 'select')) markDirty()
      onEdgesChange(changes)
    },
    [onEdgesChange, markDirty],
  )

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId],
  )

  const handleConnect = useCallback(
    (connection) => {
      markDirty()
      setEdges((current) => addEdge(connection, current))
    },
    [setEdges, markDirty],
  )

  const handleSelectionChange = useCallback(({ nodes: selected }) => {
    setSelectedNodeId(selected[0]?.id ?? null)
  }, [])

  const addNode = useCallback(
    (kind, position) => {
      markDirty()
      const entry = getCatalogEntry(kind)
      const fallbackPosition = {
        x: 80 + (nodes.length % 6) * 60,
        y: 80 + (nodes.length % 6) * 50,
      }
      setNodes((current) => [
        ...current,
        {
          id: uuidv4(),
          type: 'arch',
          position: position ?? fallbackPosition,
          data: { kind, label: entry.label, description: '', color: entry.color },
        },
      ])
    },
    [nodes.length, setNodes, markDirty],
  )

  const updateNodeData = useCallback(
    (nodeId, changes) => {
      markDirty()
      setNodes((current) =>
        current.map((node) =>
          node.id === nodeId ? { ...node, data: { ...node.data, ...changes } } : node,
        ),
      )
    },
    [setNodes, markDirty],
  )

  const deleteNode = useCallback(
    (nodeId) => {
      markDirty()
      setNodes((current) => current.filter((node) => node.id !== nodeId))
      setEdges((current) =>
        current.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
      )
      setSelectedNodeId(null)
    },
    [setNodes, setEdges, markDirty],
  )

  async function handleExportPng() {
    if (nodes.length === 0) {
      toast('Add at least one node before exporting.', 'error')
      return
    }
    try {
      await exportPng(canvasRef.current, project.name)
      toast('Exported PNG.')
    } catch {
      toast('PNG export failed in this browser.', 'error')
    }
  }

  function handleExportJson() {
    exportJson({ name: project.name, nodes, edges })
    toast('Exported JSON.')
  }

  if (!project) return null

  return (
    <div className="builder-page">
      <Toolbar
        projectName={project.name}
        saveState={saveState}
        onBack={() => navigate('/')}
        onExportPng={handleExportPng}
        onExportJson={handleExportJson}
      />
      <div className="builder-layout">
        <Sidebar onAdd={addNode} />
        <FlowCanvas
          nodes={nodes}
          edges={edges}
          onNodesChange={handleNodesChange}
          onEdgesChange={handleEdgesChange}
          onConnect={handleConnect}
          onSelectionChange={handleSelectionChange}
          onDropNode={addNode}
          canvasRef={canvasRef}
          defaultEdgeOptions={DEFAULT_EDGE_OPTIONS}
        />
        <PropertyPanel node={selectedNode} onChange={updateNodeData} onDelete={deleteNode} />
      </div>
    </div>
  )
}
