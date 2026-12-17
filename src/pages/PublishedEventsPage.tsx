import { Link, useLoaderData } from 'react-router'
import type { PublishedEventsPage } from '../api/publishedEvent'
import { formatDate } from '../utils/formatDate'

export default function PublishedEventsPage() {
  const {content, number, totalPages} = useLoaderData() as PublishedEventsPage;

  return (
    <section style={{ margin: '1rem' }}>
      <h3 style={{ marginBottom: '2rem' }}>Published events</h3>
      {content.length === 0 && totalPages === 0 ? (
        <p>There are currently no published events.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {content.map(event => (
            <li key={event.id} style={{ borderBottom: '1px solid #ccc', paddingBottom: '1rem'}}>
              <h4><Link style={{textDecoration: 'none'}} to={`/events/${encodeURIComponent(event.id)}`}>{event.name}</Link></h4>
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
        <nav aria-label="Event pages">
          {number > 0 && <Link to={`?page=${number - 1}`}>Previous</Link>}
          <span style={{ marginLeft: '1rem', marginRight: '1rem' }}>{totalPages > 0 ? `Page ${number + 1} of ${totalPages}` : `Page ${number + 1}`}</span>
          {number + 1 < totalPages && <Link to={`?page=${number + 1}`}>Next</Link>}
        </nav>
      )}
      <Link style={{ display: 'inline-block', marginTop: '1rem' }} to="/">Back to home</Link>
    </section>
  )
}
