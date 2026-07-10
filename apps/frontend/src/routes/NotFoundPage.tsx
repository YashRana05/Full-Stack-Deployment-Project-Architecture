import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="container">
      <div className="alert alertError">
        Page not found
        <div style={{ marginTop: 10 }}>
          <Link className="link" to="/">
            Back to catalog
          </Link>
        </div>
      </div>
    </div>
  )
}

