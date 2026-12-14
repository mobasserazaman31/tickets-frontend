import { useRef, useState } from 'react'
import { Form, Link, useActionData, useNavigation } from 'react-router'
import type { createEventAction } from '../api/event'
import { useAuthContext } from '../auth/AuthContext'

export default function CreateEventPage() {
  const { user, isAuthenticated, isLoading, login } = useAuthContext();
  const [ticketTypes, setTicketTypes] = useState([0])
  const nextTicketTypeId = useRef(1)
  const actionData = useActionData<typeof createEventAction>()
  const navigation = useNavigation()
  const isSubmitting = navigation.state !== 'idle'

  function addTicketType() {
    const id = nextTicketTypeId.current++
    setTicketTypes(current => [...current, id])
  }

  function removeTicketType(id: number) {
    setTicketTypes(current => current.filter(ticketTypeId => ticketTypeId !== id))
  }

  if (isLoading) {
    return <p>Loading...</p>
  }
  if (!isAuthenticated) {
    return (
      <section className="create-event container">
        <p>You must be logged in to create an event.</p>
        <button className="button button-primary" onClick={login}>Sign in</button>
        <Link className="button button-secondary" to="/">Back to Home</Link>
      </section>
    )
  }

  if (actionData && !('error' in actionData)) {
    return (
      <section className="create-event container">
        <h1>Event created</h1>
        <p>{actionData.name} was created successfully.</p>
        <Link className="button button-secondary" to="/my-events">My Events</Link>
      </section>
    )
  }

  return (
    <section className="create-event container">
      <h1>Create Event</h1>
      <Form className="create-event-form" method="post">
        {actionData && 'error' in actionData && <p role="alert">{actionData.error}</p>}
        <label>
          Event Name:
          <input type="text" name="name" required />
        </label>
        <label>
          Start Date:
          <input type="datetime-local" name="start" required />
        </label>
        <label>
          End Date:
          <input type="datetime-local" name="end" required />
        </label>
        <label>
          Time Zone:
          <select name="timeZone" defaultValue="" required>
            <option value="" disabled>Select a time zone</option>
            <option value="America/St_Johns">Newfoundland (St. John's)</option>
            <option value="America/Halifax">Atlantic (Halifax)</option>
            <option value="America/Toronto">Eastern (Toronto)</option>
            <option value="America/Winnipeg">Central (Winnipeg)</option>
            <option value="America/Regina">Saskatchewan (Regina)</option>
            <option value="America/Edmonton">Mountain (Edmonton)</option>
            <option value="America/Vancouver">Pacific (Vancouver)</option>
            <option value="America/Whitehorse">Yukon (Whitehorse)</option>
          </select>
        </label>
        <label>
          Venue:
          <input type="text" name="venue" required />
        </label>
        <label>
          Status:
          <select name="status" defaultValue="" required>
            <option value="" disabled>Select a status</option>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
          </select>
        </label>
        {ticketTypes.map((id, index) => (
          <fieldset key={id}>
            <legend>Ticket Type - {index + 1}</legend>
            <label>
              Name:
              <input type="text" name="ticketTypeName" required />
            </label>
            <label>
              Price:
              <input type="number" name="ticketTypePrice" step="any" required />
            </label>
            <label>
              Quantity:
              <input type="number" name="ticketTypeTotalAvailable" required />
            </label>
            {ticketTypes.length > 1 && (
              <button className="button button-secondary" type="button" onClick={() => removeTicketType(id)}>
                Remove ticket type {index + 1}
              </button>
            )}
          </fieldset>
        ))}
        <button className="button button-secondary" type="button" onClick={addTicketType}>Add ticket type</button>
        <button className="button button-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating event...' : 'Create Event'}
        </button>
      </Form>
      <Link style={{marginTop: '1rem'}} className="button button-secondary" to="/">Back to Home</Link>
    </section>
  )
}

  
