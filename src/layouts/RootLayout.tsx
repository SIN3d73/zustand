import { NavLink, Outlet } from 'react-router-dom'
import { useIsAuthenticated, useLogout, useUser } from '../stores/useAuthStore.tsx';
import { ThemeSwitcher } from '../components/ThemeSwitcherComponent.tsx';
import { ProtectedRoute } from '../components/ProtectedRoute.tsx';

export default function RootLayout() {
  const linkStyle: React.CSSProperties = {marginRight: 12}
  const activeStyle: React.CSSProperties = {textDecoration: 'underline'}
  const logout = useLogout()
  const isAuthed = useIsAuthenticated()
  const user = useUser()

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
        <NavLink to="/counter" style={({isActive}) => ({...linkStyle, ...(isActive ? activeStyle : {})})}>
          Counter
        </NavLink>
        <NavLink to="/todo-list" style={({isActive}) => ({...linkStyle, ...(isActive ? activeStyle : {})})}>
          TodoList
        </NavLink>
        <NavLink to="/users" style={({isActive}) => ({...linkStyle, ...(isActive ? activeStyle : {})})}>
          Users
        </NavLink>
      </nav>

      <ProtectedRoute>
        <div style={{paddingLeft: 16}}>
          <Outlet/>
        </div>
      </ProtectedRoute>
    </div>
  )
}
