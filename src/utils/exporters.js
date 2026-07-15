import { toPng } from 'html-to-image'

function triggerDownload(href, filename) {
  const link = document.createElement('a')
  link.href = href
  link.download = filename
  link.click()
}

function safeFilename(name) {
  return name.replace(/[^a-zA-Z0-9-_]+/g, '-').toLowerCase() || 'diagram'
}

// UI chrome that should not appear in the exported image.
const EXCLUDED_CLASSES = ['react-flow__minimap', 'react-flow__controls', 'react-flow__panel']

function isExportable(domNode) {
  return !EXCLUDED_CLASSES.some((cls) => domNode.classList?.contains(cls))
}

/** Renders the given DOM element to a PNG file and downloads it. */
export async function exportPng(element, projectName) {
  const dataUrl = await toPng(element, {
    backgroundColor: '#f8fafc',
    pixelRatio: 2,
    filter: isExportable,
  })
  triggerDownload(dataUrl, `${safeFilename(projectName)}.png`)
}

/** Downloads the project's diagram (name, nodes, edges) as a JSON file. */
export function exportJson(project) {
  const payload = {
    name: project.name,
    exportedAt: new Date().toISOString(),
    nodes: project.nodes,
    edges: project.edges,
  }
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  triggerDownload(url, `${safeFilename(project.name)}.json`)
  URL.revokeObjectURL(url)
}
