import {
  FiMonitor,
  FiServer,
  FiDatabase,
  FiZap,
  FiGlobe,
  FiHardDrive,
  FiShuffle,
  FiGitMerge,
  FiShield,
  FiCloud,
} from 'react-icons/fi'

// MIME type used to carry the node kind during sidebar drag-and-drop.
export const DRAG_MIME_TYPE = 'application/archflow-node'

// The architecture components users can drag onto the canvas.
export const NODE_CATALOG = [
  { kind: 'frontend', label: 'Frontend', color: '#6366f1', icon: FiMonitor },
  { kind: 'backend', label: 'Backend', color: '#0ea5e9', icon: FiServer },
  { kind: 'database', label: 'Database', color: '#10b981', icon: FiDatabase },
  { kind: 'cache', label: 'Cache', color: '#f59e0b', icon: FiZap },
  { kind: 'cdn', label: 'CDN', color: '#8b5cf6', icon: FiGlobe },
  { kind: 'storage', label: 'Storage', color: '#64748b', icon: FiHardDrive },
  { kind: 'queue', label: 'Message Queue', color: '#ec4899', icon: FiShuffle },
  { kind: 'gateway', label: 'API Gateway', color: '#14b8a6', icon: FiGitMerge },
  { kind: 'auth', label: 'Authentication', color: '#ef4444', icon: FiShield },
  { kind: 'external', label: 'External API', color: '#78716c', icon: FiCloud },
]

export const NODE_COLORS = [
  '#6366f1',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
  '#ef4444',
  '#64748b',
  '#78716c',
]

export function getCatalogEntry(kind) {
  return NODE_CATALOG.find((entry) => entry.kind === kind) ?? NODE_CATALOG[0]
}
