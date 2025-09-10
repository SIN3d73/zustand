import type { PropsWithChildren } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore, selectIsAuthenticated } from '../stores/useAuthStore.tsx'

export function ProtectedRoute({ children }: PropsWithChildren) {
  const isAuthed = useAuthStore(selectIsAuthenticated)
  return isAuthed ? <>{children || <Outlet />}</> : <Navigate to="/login" replace />
}
