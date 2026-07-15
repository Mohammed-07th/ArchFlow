import { useToastStore } from '../../context/toastStore'

export default function ToastContainer() {
  const toasts = useToastStore((state) => state.toasts)

  return (
    <div className="toast-container" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      ))}
    </div>
  )
}
