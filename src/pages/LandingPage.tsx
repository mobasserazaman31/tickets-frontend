import { Link } from 'react-router'

export default function LandingPage() {
  return (
    <section className="hero container">
      <h1>Find your next event</h1>
      <p>Discover events or bring people together by creating your own.</p>
      <div className="hero-actions">
        <Link style={{ marginRight: '1rem' }} to="/events">Browse events</Link>
        <Link to="/create-event">Create an event</Link>
      </div>
    </section>
  )
}
