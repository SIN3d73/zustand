import { Link } from 'react-router-dom'

const mockUsers = [
  { id: '1', name: 'Ada Lovelace' },
  { id: '2', name: 'Alan Turing' },
  { id: '3', name: 'Grace Hopper' },
]

export default function Users() {
  return (
    <section>
      <h1>Users</h1>
      <ul>
        {mockUsers.map((u) => (
          <li key={u.id}>
            <Link to={`/users/${u.id}`}>{u.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
