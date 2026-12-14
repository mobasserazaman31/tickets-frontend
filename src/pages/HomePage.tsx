import { useAuthContext } from '../auth/AuthContext'
import { dashboards } from '../auth/dashboardRoles'
import { Link } from 'react-router'
import LandingPage from './LandingPage'

export default function HomePage() {
  const { user, isLoading, isAuthenticated } = useAuthContext()

  if (isLoading) return <p className="container page-status">Checking sign-in...</p>
  if (!isAuthenticated) return <LandingPage />

  return (
    <section className="organizer-dashboard container">
      <nav className="dashboard-links" aria-label="Main pages">
        <Link to="/events" className="button button-secondary">Browse Events</Link>
        <Link to="/create-event" className="button button-secondary">Create Event</Link>
        <Link to="/my-events" className="button button-secondary">My Events</Link>
        <Link to="/my-tickets" className="button button-secondary">My Tickets</Link>
      </nav>
    </section>
  )
}
