import { Navigate, useLocation } from 'react-router-dom'
import { Icon } from '../ui/Icon'
import { homePathForRole, useAuth } from '../../context/AuthContext'
import type { UserRole } from '../../api/types'

interface ProtectedRouteProps {
  roles?: UserRole[]
  children: React.ReactNode
}

export function ProtectedRoute({ roles, children }: ProtectedRouteProps) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3 text-on-surface-variant">
          <Icon name="progress_activity" className="animate-spin text-primary" size={32} />
          <p className="text-body-md">Loading session...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to={homePathForRole(user.role)} replace />
  }

  return children
}
