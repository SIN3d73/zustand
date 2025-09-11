import { Link } from 'react-router-dom'
import { useGetAllUsers } from '../stores/useUsersStore'

export default function Users() {
  const users = useGetAllUsers()
  return (
    <section>
      <h1>Users</h1>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            <Link to={`/users/${u.id}`}>{u.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
