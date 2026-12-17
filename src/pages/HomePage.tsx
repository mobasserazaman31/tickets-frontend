import { useAuthContext } from '../auth/AuthContext'
import { Link } from 'react-router'
import LandingPage from './LandingPage'

export default function HomePage() {
  const { isLoading, isAuthenticated } = useAuthContext()

  if (isLoading) return <p className="container page-status">Checking sign-in...</p>
  if (!isAuthenticated) return <LandingPage />

  const LinkStyle = {
    textDecoration: 'none',
    marginBottom: '1rem',
    color: 'black',
  }

  const buttonStyle = {
    marginBottom: '1rem',
    width: '150px'

  }

  return (
    <section >
      <nav style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', }} aria-label="Main pages">
        <button style={buttonStyle}><Link style={LinkStyle} to="/events">Browse Events</Link></button>
        <button style={buttonStyle}><Link style={LinkStyle} to="/create-event">Create Event</Link></button>
        <button style={buttonStyle}><Link style={LinkStyle} to="/my-events">My Events</Link></button>
        <button style={buttonStyle}><Link style={LinkStyle} to="/my-tickets">My Tickets</Link></button>
      </nav>
    </section>
  )
}
