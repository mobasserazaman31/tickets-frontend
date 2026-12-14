import { Link, useLoaderData } from 'react-router'
import { useState } from 'react';
import type { PublishedEvent } from '../api/publishedEvent'
import { formatDate } from '../utils/formatDate'
import { purchaseTicket } from '../api/ticket';
import { isAxiosError } from 'axios';

export default function PublishedEventPage() {
  const event = useLoaderData() as PublishedEvent;
  const [purchaseStatus, setPurchaseStatus] = useState(false);
  const [purchaseError, setPurchaseError] = useState<string | null>(null);

  const handleTicketPurchase = async (ticketTypeId: string) => {
    try {
      const result = await purchaseTicket(ticketTypeId);
      setPurchaseStatus(true);
      console.log('Ticket purchased successfully', result);
    } catch (error) {
      if(isAxiosError(error)) {
        console.log('Error purchasing ticket', error.response?.data?.error);
        setPurchaseError(error.response?.data?.error);

      }else {
        console.error('Error purchasing ticket', error);
        setPurchaseError('An unexpected error occurred.');
      }
    }
  }

  if(purchaseStatus) {
    return (
      <section className="events container">
        <h1>Ticket Purchased Successfully!</h1>
        <Link className="button button-secondary" to="/events">Back to Events</Link>
      </section>
    );
  }

  return (
    <section className="events container">
      <h1>{event.name}</h1>
      <p><strong>Venue:</strong> {event.venue}</p>
      <p><strong>Start:</strong> <time dateTime={event.start}>{formatDate(event.start, event.timeZone)}</time></p>
      <p><strong>End:</strong> <time dateTime={event.end}>{formatDate(event.end, event.timeZone)}</time></p>
      <p><strong>Time zone:</strong> {event.timeZone}</p>
      {event.ticketTypes && event.ticketTypes.length > 0 && (
        <section className="ticket-types">
          <h2>Ticket Types</h2>
          <ul className="ticket-types-list">
            {event.ticketTypes.map(ticket => (
              <li className="ticket-type" key={ticket.id}>
                <p><strong>{ticket.name}</strong></p>
                <p>{ticket.description}</p>
                <p>Price: ${ticket.price}</p>
                <button onClick={() => handleTicketPurchase(ticket.id)} className="button button-primary" type="button">
                  Buy Ticket
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {purchaseError && <p className="error">{purchaseError}</p>}
      <Link className="button button-secondary" to="/events">Back</Link>
    </section>
  )
}