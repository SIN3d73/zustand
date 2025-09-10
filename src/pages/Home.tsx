import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1>Home</h1>
      <p>Welcome! Explore the pages using the nav above.</p>
      <p>
        Try the <Link to="/users">Users</Link> page.
      </p>
    </section>
  )
}
