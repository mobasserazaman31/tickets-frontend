import { useRef, useState } from 'react'
import { Form, Link, useActionData, useNavigation } from 'react-router'
import type { createEventAction } from '../api/event'
import { useAuthContext } from '../auth/AuthContext'
import Stack from '@mui/material/Stack';
import Item from '@mui/material/ListItem';
import Button from '@mui/material/Button';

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
      <section>
        <h3>You must be logged in to create an event.</h3>
        <button style={{ marginRight: '1rem' }} onClick={login}>
          Sign in
        </button>
        <Link to="/">Back to Home</Link>
      </section>
    )
  }

  if (actionData && !('error' in actionData)) {
    return (
      <section style={{margin: '1rem'}}>
        <h3>{actionData.name} was created successfully.</h3>
        <Link to="/my-events">Go to My Events</Link>
      </section>
    )
  }

  return (
    <section style={{margin: '1rem'}}>
      <h3>Create Event</h3>
      <Form  style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: 'fit-content' }} method="post">
        {actionData && 'error' in actionData && <p role="alert">{actionData.error}</p>}
        <label>
          Event Name:
          <input style = {{ marginLeft: '1rem' }} type="text" name="name" required />
        </label>
        <label>
          Start Date:
          <input style = {{ marginLeft: '1rem' }} type="datetime-local" name="start" required />
        </label>
        <label>
          End Date:
          <input style = {{ marginLeft: '1rem' }} type="datetime-local" name="end" required />
        </label>
        <label>
          Time Zone:
          <select style = {{ marginLeft: '1rem' }} name="timeZone" defaultValue="" required>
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
          <input style = {{ marginLeft: '1rem' }} type="text" name="venue" required />
        </label>
        {ticketTypes.map((id, index) => (
          <fieldset style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '1rem 0' }} key={id}>
            <legend>Ticket Type - {index + 1}</legend>
            <label>
              Name:
              <input style = {{ marginLeft: '1rem' }} type="text" name="ticketTypeName" required />
            </label>
            <label>
              Price:
              <input style = {{ marginLeft: '1rem' }} type="number" name="ticketTypePrice" step="any" required />
            </label>
            <label>
              Quantity:
              <input style = {{ marginLeft: '1rem' }} type="number" name="ticketTypeTotalAvailable" required />
            </label>
            {ticketTypes.length > 1 && (
              <button className="button button-secondary" type="button" onClick={() => removeTicketType(id)}>
                Remove ticket type {index + 1}
              </button>
            )}
          </fieldset>
        ))}
        <button style={{ width: '150px' }} type="button" onClick={addTicketType}>Add ticket type</button>
        <button style={{ width: '150px' }} type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating event...' : 'Create Event'}
        </button>
      </Form>
      <Link style={{ display: 'inline-block', marginTop: '1rem' }} className="button button-secondary" to="/">Back to Home</Link>
    </section>
  )
}


