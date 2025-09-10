import { useParams, Link } from 'react-router-dom'

export default function UserDetails() {
  const { id } = useParams<{ id: string }>()
  return (
    <section>
      <h1>User Details</h1>
      <p>User ID: {id}</p>
      <p>
        <Link to="/users">Back to Users</Link>
      </p>
    </section>
  )
}
