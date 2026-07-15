import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../../context/authStore'

/** Redirects guests to the login page. Props: children. */
export default function ProtectedRoute({ children }) {
  const session = useAuthStore((state) => state.session)
  if (!session) return <Navigate to="/login" replace />
  return children
}
