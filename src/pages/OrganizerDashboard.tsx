import { Link } from 'react-router'

export default function OrganizerDashboard() {
  return (
    <section className="organizer-dashboard container">
      <h1>Organizer Dashboard</h1>
      <nav className="dashboard-links" aria-label="Organizer dashboard">
        <Link to="/events/create" className="button button-primary">Create Event</Link>
        <Link to="/events/drafts" className="button button-secondary">Drafts</Link>
        <Link to="/events/published" className="button button-secondary">My Published Events</Link>
      </nav>
      <Link to="/" className="button button-secondary dashboard-home">Back</Link>
    </section>
  )
}