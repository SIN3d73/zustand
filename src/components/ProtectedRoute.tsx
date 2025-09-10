import type { PropsWithChildren } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useIsAuthenticated } from '../stores/useAuthStore'

export function ProtectedRoute({children}: PropsWithChildren) {
  const isAuthed = useIsAuthenticated();
  return isAuthed ? <>{children || <Outlet/>}</> : <Navigate to="/login" replace/>
}
