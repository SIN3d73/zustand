import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <h1>404 - Not Found</h1>
      <p>The page you requested could not be found.</p>
      <p>
        <Link to="/">Go Home</Link>
      </p>
    </section>
  )
}
