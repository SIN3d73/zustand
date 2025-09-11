import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import Home from './pages/Home'
import TodoList from './pages/TodoList'
import Users from './pages/Users'
import UserDetails from './pages/UserDetails'
import NotFound from './pages/NotFound'
import LoginForm from './pages/LoginForm.tsx';
import { useAuthStore } from './stores/useAuthStore.tsx';
import Counter from './pages/Counter'

window.token = `Bearer ${useAuthStore.getState().token}`;

const router = createBrowserRouter([
  {
    path: '/',
    children: [
      {path: 'login', element: <LoginForm/>},
      {
        element: <RootLayout/>, children: [
          {index: true, element: <Home/>},
          {path: 'todo-list', element: <TodoList/>},
          {path: 'counter', element: <Counter/>},
          {path: 'users', element: <Users/>},
          {path: 'users/:id', element: <UserDetails/>},
          {path: '*', element: <NotFound/>},
        ]
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
