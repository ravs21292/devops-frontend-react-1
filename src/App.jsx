import { useEffect, useState } from 'react'
import './App.css'

// Production: VITE_API_BASE_URL from .env.production (empty = same host as the React app, e.g. EC2 nginx).
// Development: leave unset; app uses /items and Vite proxies to VITE_DEV_BACKEND (.env.development).
const apiBase = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const url = apiBase ? `${apiBase}/items` : '/items'
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => setItems(data.items ?? []))
      .catch((err) => setError(err.message ?? 'Failed to load items'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="page">
      <header className="header">
        <h1>Items</h1>
        <p className="subtitle">Data from the FastAPI backend</p>
      </header>

      <main className="main">
        {loading && <p className="muted">Loading…</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && (
          <ul className="list">
            {items.map((item) => (
              <li key={item.id} className="list-item">
                <span className="id">{item.id}</span>
                <span className="name">{item.name}</span>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}

export default App
