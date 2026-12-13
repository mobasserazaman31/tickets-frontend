import { Link } from 'react-router'

export default function AttendeeDashboard() {
  return (
    <section className="organizer-dashboard container">
      <h1>Attendee Dashboard</h1>
      <nav className="dashboard-links" aria-label="Attendee dashboard">
        <Link to="/attendee/tickets" className="button button-primary">My Tickets</Link>
      </nav>
      <Link to="/" className="button button-secondary dashboard-home">Back</Link>
    </section>
  )
}