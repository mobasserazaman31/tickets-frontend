import { Link, useLoaderData } from 'react-router'
import type { PublishedEventsPage } from '../api/publishedEvent'
import { formatDate } from '../utils/formatDate'

export default function PublishedEventsPage() {
  const {content, number, totalPages} = useLoaderData() as PublishedEventsPage;

  return (
    <section className="events container">
      <h1>Published events</h1>
      {content.length === 0 && totalPages === 0 ? (
        <p>There are currently no published events.</p>
      ) : (
        <ul className="events-list">
          {content.map(event => (
            <li className="event" key={event.id}>
              <h2><Link to={`/events/${encodeURIComponent(event.id)}`}>{event.name}</Link></h2>
              <p>{event.venue}</p>
              <p>
                <time dateTime={event.start}>{formatDate(event.start, event.timeZone)}</time>
                {' – '}
                <time dateTime={event.end}>{formatDate(event.end, event.timeZone)}</time>
                {' '}({event.timeZone})
              </p>
            </li>
          ))}
        </ul>
      )}
      {(totalPages > 1 || number > 0) && (
        <nav className="pagination" aria-label="Event pages">
          {number > 0 && <Link to={`?page=${number - 1}`}>Previous</Link>}
          <span>{totalPages > 0 ? `Page ${number + 1} of ${totalPages}` : `Page ${number + 1}`}</span>
          {number + 1 < totalPages && <Link to={`?page=${number + 1}`}>Next</Link>}
        </nav>
      )}
      <Link className="button button-secondary" to="/">Back to home</Link>
    </section>
  )
}
