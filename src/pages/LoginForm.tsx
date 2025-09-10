import { type FormEvent, useState } from 'react'
import { useAuthStore, selectAuthStatus, selectError } from '../stores/useAuthStore'
import { useNavigate } from 'react-router-dom';

export default function LoginForm() {
  const [email, setEmail] = useState('ada@example.com')
  const [password, setPassword] = useState('password')
  const navigate = useNavigate();

  const login = useAuthStore((s) => s.login)
  const status = useAuthStore(selectAuthStatus)
  const error = useAuthStore(selectError)


  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await login(email, password)
      navigate('/')
    } catch {
      // error already in store
    }
  }


  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="email"
        autoComplete="username"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password"
        autoComplete="current-password"
      />
      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Signing in...' : 'Sign in'}
      </button>
      {status === 'error' && <div style={{ color: 'crimson' }}>{error}</div>}
    </form>
  )
}
