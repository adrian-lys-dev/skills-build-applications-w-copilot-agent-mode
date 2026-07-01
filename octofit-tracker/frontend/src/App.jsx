import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import './App.css'

function HomePage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body p-5">
              <h1 className="display-6 fw-bold">OctoFit Tracker</h1>
              <p className="lead text-muted">
                A modern multi-tier fitness companion for logging workouts, tracking teams, and leading the leaderboard.
              </p>
              <Link className="btn btn-primary btn-lg" to="/about">
                Explore features
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AboutPage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body p-5">
              <h2 className="h4 fw-semibold">What this app includes</h2>
              <ul className="mt-3">
                <li>Activity logging and profile management</li>
                <li>Team collaboration and challenges</li>
                <li>Leaderboard insights and workout suggestions</li>
              </ul>
              <Link className="btn btn-outline-secondary mt-3" to="/">
                Back home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            OctoFit Tracker
          </Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </Router>
  )
}

export default App
