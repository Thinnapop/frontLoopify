import { Routes, Route, NavLink, Outlet } from 'react-router-dom'
import './App.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">loopify</div>
      <nav className="nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
        <NavLink to="/search" className={({ isActive }) => isActive ? 'active' : ''}>Search</NavLink>
        <NavLink to="/library" className={({ isActive }) => isActive ? 'active' : ''}>Your Library</NavLink>
      </nav>
    </aside>
  )
}

function Topbar() {
  return (
    <header className="topbar">
      <div className="actions">
        <button aria-label="Back">◀</button>
        <button aria-label="Forward">▶</button>
      </div>
      <div className="search-placeholder">Explore music</div>
    </header>
  )
}

function PlayerBar() {
  return (
    <footer className="player">
      <div className="now-playing">
        <div className="title">Not Playing</div>
        <div className="artist">—</div>
      </div>
      <div className="controls">
        <button>⏮</button>
        <button>▶️/⏸</button>
        <button>⏭</button>
      </div>
      <div className="extra">
        <div className="progress">
          <div className="bar">
            <div className="fill" style={{ width: '20%' }} />
          </div>
        </div>
      </div>
    </footer>
  )
}

function Layout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="content">
        <Topbar />
        <main className="page">
          <Outlet />
        </main>
      </div>
      <PlayerBar />
    </div>
  )
}

function HomePage() {
  return (
    <div className="grid">
      {Array.from({ length: 8 }).map((_, i) => (
        <div className="card" key={i}>
          <div className="thumb" />
          <div className="meta">
            <div className="title">Playlist {i + 1}</div>
            <div className="subtitle">Curated tracks</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function SearchPage() {
  return (
    <div className="search">
      <input className="search-input" placeholder="What do you want to listen to?" />
      <div className="grid">
        {['Pop', 'Hip-hop', 'Chill', 'Focus', 'Workout', 'Indie'].map((g) => (
          <div className="tile" key={g}>{g}</div>
        ))}
      </div>
    </div>
  )
}

function LibraryPage() {
  return (
    <div className="library">
      <div className="empty">Your library is empty. Save playlists and albums.</div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="library" element={<LibraryPage />} />
      </Route>
    </Routes>
  )
}
