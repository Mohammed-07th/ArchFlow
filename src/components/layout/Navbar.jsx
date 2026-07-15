import { useNavigate } from 'react-router-dom'
import { FiLogOut, FiBox } from 'react-icons/fi'
import { useAuthStore } from '../../context/authStore'
import { toast } from '../../context/toastStore'

export default function Navbar() {
  const session = useAuthStore((state) => state.session)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    toast('Logged out.')
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <FiBox aria-hidden="true" />
        <span>ArchFlow</span>
      </div>
      <div className="navbar-user">
        <span className="navbar-username">{session?.username}</span>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={handleLogout}
          aria-label="Log out"
        >
          <FiLogOut aria-hidden="true" /> Logout
        </button>
      </div>
    </header>
  )
}
