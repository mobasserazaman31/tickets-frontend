import { Link, useRevalidator, useRouteError } from 'react-router'

export default function PublishedEventsError({ backTo, backLabel }: { backTo: string; backLabel: string }) {
  const error = useRouteError()
  const revalidator = useRevalidator()
  const message = error instanceof Error ? error.message : 'Please check the page address or try again.'

  return (
    <section className="events container" role="alert">
      <h1>Could not load published events</h1>
      <p>{message}</p>
      <button type="button" className="button button-secondary" onClick={() => revalidator.revalidate()} disabled={revalidator.state !== 'idle'}>
        {revalidator.state === 'idle' ? 'Try again' : 'Trying again...'}
      </button>{' '}
      <Link className="button button-secondary" to={backTo}>{backLabel}</Link>
    </section>
  )
}
