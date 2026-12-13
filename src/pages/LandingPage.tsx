import { ButtonLink } from '../components/Button.tsx'

export default function LandingPage() {
  return (
    <section className="hero container">
      <h1>Find your next event</h1>
      <p>Discover events or bring people together by creating your own.</p>
      <div className="hero-actions">
        <ButtonLink variant="primary" href="/events">Browse events</ButtonLink>
        <ButtonLink variant="secondary" href="/events/create">Create an event</ButtonLink>
      </div>
    </section>
  )
}
