import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore.js'

export default function ProtectedRoute({ children, allowedRoles }) {
  const { isLoggedIn, role } = useAuthStore()
  const location             = useLocation()

  if (!isLoggedIn || !role) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/403" replace />
  }

  return children
}
