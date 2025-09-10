import { NavLink, Outlet } from 'react-router-dom'
import { selectIsAuthenticated, selectLogout, selectUser, useAuthStore } from '../stores/useAuthStore.tsx';
import { ThemeSwitcher } from '../components/ThemeSwitcherComponent.tsx';
import { ProtectedRoute } from '../components/ProtectedRoute.tsx';

export default function RootLayout() {
  const linkStyle: React.CSSProperties = {marginRight: 12}
  const activeStyle: React.CSSProperties = {textDecoration: 'underline'}
  const logout = useAuthStore(selectLogout)
  const isAuthed = useAuthStore(selectIsAuthenticated)
  const user = useAuthStore(selectUser)


  return (
    <div>
      {isAuthed && <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
        <div>Welcome, {user?.name}!</div>
        <button onClick={logout}>Logout</button>
      </div>}
      <ThemeSwitcher/>
      <nav style={{marginBottom: 16}}>
        <NavLink to="/" end style={({isActive}) => ({...linkStyle, ...(isActive ? activeStyle : {})})}>
          Home
        </NavLink>
        <NavLink to="/about" style={({isActive}) => ({...linkStyle, ...(isActive ? activeStyle : {})})}>
          About
        </NavLink>
        <NavLink to="/users" style={({isActive}) => ({...linkStyle, ...(isActive ? activeStyle : {})})}>
          Users
        </NavLink>
      </nav>

      <ProtectedRoute>
        <Outlet/>
      </ProtectedRoute>
    </div>
  )
}
