import { Link, useRevalidator, useRouteError } from 'react-router'
import { isAxiosError } from 'axios'

export default function TicketDetailsError() {
  const error = useRouteError()
  const revalidator = useRevalidator()
  const message = isAxiosError(error) && error.response
    ? `The server returned HTTP ${error.response.status}.`
    : error instanceof Error ? error.message : 'Please try again.'

  return (
    <section className="tickets container" role="alert">
      <h1>Could not load ticket details</h1>
      <p>{message}</p>
      <button className="button button-secondary" type="button" onClick={() => revalidator.revalidate()} disabled={revalidator.state !== 'idle'}>
        {revalidator.state === 'idle' ? 'Try again' : 'Trying again...'}
      </button>{' '}
      <Link className="button button-secondary" to="/attendee/tickets">Back</Link>
    </section>
  )
}
