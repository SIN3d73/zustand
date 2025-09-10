import { type FormEvent, useState } from 'react'
import { useLogin } from '../stores/useAuthStore'
import { useNavigate } from 'react-router-dom';

export default function LoginForm() {
  const [email, setEmail] = useState('test@example.com')
  const [password, setPassword] = useState('test1234')
  const navigate = useNavigate();

  const login = useLogin();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await login(email, password)
      navigate('/')
    } catch {
      alert('Invalid credentials')
    }
  }


  return (
    <form onSubmit={onSubmit} style={{display: 'grid', gap: 8, maxWidth: 320}}>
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
      <button type="submit">
        Sign in
      </button>
    </form>
  )
}
