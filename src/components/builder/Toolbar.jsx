import { FiArrowLeft, FiImage, FiFileText } from 'react-icons/fi'

/**
 * Top toolbar of the builder.
 * Props: projectName, saveState ('saved' | 'saving'), onBack, onExportPng, onExportJson.
 */
export default function Toolbar({ projectName, saveState, onBack, onExportPng, onExportJson }) {
  return (
    <div className="builder-toolbar">
      <div className="toolbar-left">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Back to dashboard">
          <FiArrowLeft aria-hidden="true" />
        </button>
        <h1 className="toolbar-title">{projectName}</h1>
        <span className="save-state" aria-live="polite">
          {saveState === 'saving' ? 'Saving…' : 'Saved'}
        </span>
      </div>
      <div className="toolbar-right">
        <button type="button" className="btn" onClick={onExportPng} aria-label="Export as PNG">
          <FiImage aria-hidden="true" /> PNG
        </button>
        <button type="button" className="btn" onClick={onExportJson} aria-label="Export as JSON">
          <FiFileText aria-hidden="true" /> JSON
        </button>
      </div>
    </div>
  )
}
