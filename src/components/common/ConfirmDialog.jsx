import { useEffect, useRef } from 'react'

/**
 * Accessible confirmation dialog.
 * Props: open, title, message, confirmLabel, onConfirm, onCancel.
 */
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  onConfirm,
  onCancel,
}) {
  const confirmRef = useRef(null)

  useEffect(() => {
    if (open) confirmRef.current?.focus()
  }, [open])

  if (!open) return null

  function handleKeyDown(event) {
    if (event.key === 'Escape') onCancel()
  }

  return (
    <div className="dialog-backdrop" onKeyDown={handleKeyDown}>
      <div role="alertdialog" aria-modal="true" aria-label={title} className="dialog">
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="dialog-actions">
          <button type="button" className="btn" onClick={onCancel} aria-label="Cancel">
            Cancel
          </button>
          <button
            type="button"
            ref={confirmRef}
            className="btn btn-danger"
            onClick={onConfirm}
            aria-label={confirmLabel}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
