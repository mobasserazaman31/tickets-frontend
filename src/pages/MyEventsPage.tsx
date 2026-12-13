import { Link, useLoaderData } from "react-router";
import type { eventsLoader } from "../api/event";
import { formatDate } from "../utils/formatDate";

export default function MyEventsPage() {

    const { content, number, totalPages } = useLoaderData<typeof eventsLoader>();
    
    return (
        <section className="events my-events container">
            <h1>My Events</h1>
            {content.length === 0 && totalPages === 0 ? (
                <p>You have no events yet.</p>
            ) : (
                <ul className="events-list">
                    {content.map(event => (
                        <li className="event" key={event.id}>
                            <h2>{event.name}</h2>
                            <p><strong>Event ID:</strong> {event.id}</p>
                            <p><strong>Start:</strong> <time dateTime={event.start}>{formatDate(event.start, event.timeZone)}</time></p>
                            <p><strong>End:</strong> <time dateTime={event.end}>{formatDate(event.end, event.timeZone)}</time></p>
                            <p><strong>Time zone:</strong> {event.timeZone}</p>
                            <p><strong>Venue:</strong> {event.venue}</p>
                            <p><strong>Status:</strong> {event.status}</p>
                            {event.createdAt && <p><strong>Created:</strong> <time dateTime={event.createdAt}>{formatDate(event.createdAt, event.timeZone)}</time></p>}
                            {event.updatedAt && <p><strong>Updated:</strong> <time dateTime={event.updatedAt}>{formatDate(event.updatedAt, event.timeZone)}</time></p>}
                            <section className="ticket-types">
                                <h3>Ticket Types</h3>
                                {event.ticketTypes.length === 0 ? (
                                    <p>No ticket types.</p>
                                ) : (
                                    <ul className="ticket-types-list">
                                        {event.ticketTypes.map(ticket => (
                                            <li className="ticket-type" key={ticket.id}>
                                                <p><strong>Name:</strong> {ticket.name}</p>
                                                <p><strong>Ticket type ID:</strong> {ticket.id}</p>
                                                <p><strong>Price:</strong> {ticket.price}</p>
                                                {ticket.description && <p><strong>Description:</strong> {ticket.description}</p>}
                                                <p><strong>Total available:</strong> {ticket.totalAvailable}</p>
                                                {ticket.createdAt && <p><strong>Created:</strong> <time dateTime={ticket.createdAt}>{formatDate(ticket.createdAt, event.timeZone)}</time></p>}
                                                {ticket.updatedAt && <p><strong>Updated:</strong> <time dateTime={ticket.updatedAt}>{formatDate(ticket.updatedAt, event.timeZone)}</time></p>}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {(totalPages > 1 || number > 0) && (
                                    <nav className="pagination" aria-label="My event pages">
                                        {number > 0 && <Link to={`?page=${number - 1}`}>Previous</Link>}
                                        <span>{totalPages > 0 ? `Page ${number + 1} of ${totalPages}` : `Page ${number + 1}`}</span>
                                        {number + 1 < totalPages && <Link to={`?page=${number + 1}`}>Next</Link>}
                                    </nav>
                                )}
                            </section>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}