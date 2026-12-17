import { Link, useLoaderData } from "react-router";
import type { eventsLoader } from "../api/event";
import { formatDate } from "../utils/formatDate";

export default function MyEventsPage() {

    const { content, number, totalPages } = useLoaderData<typeof eventsLoader>();

    return (
        <section className="events my-events container">
            <h3>My Events</h3>
            {content.length === 0 && totalPages === 0 ? (
                <p>You have no events yet.</p>
            ) : (
                <ul style={{ listStyle: 'none'}} className="events-list">
                    {content.map(event => (
                        <li  style={{ borderBottom: '1px solid #ccc'}} key={event.id}>
                            <h4>{event.name}</h4>
                            <p><time dateTime={event.start}>{formatDate(event.start, event.timeZone)}</time> - <time dateTime={event.end}>{formatDate(event.end, event.timeZone)}</time> {event.timeZone} </p>
                            <p>{event.venue}</p>
                            <section className="ticket-types">
                                <h4>Ticket Types</h4>
                                {event.ticketTypes.length === 0 ? (
                                    <p>No ticket types.</p>
                                ) : (
                                    <ul className="ticket-types-list">
                                        {event.ticketTypes.map(ticket => (
                                            <li className="ticket-type" key={ticket.id}>
                                                <p>{ticket.name} - {ticket.price} USD - {ticket.totalAvailable} available</p>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                            </section>
                        </li>
                    ))}
                </ul>
            )}
            {(totalPages > 1 || number > 0) && (
                <nav className="pagination" aria-label="My event pages">
                    {number > 0 && <Link to={`?page=${number - 1}`}>Previous</Link>}
                    <span style={{ margin: '0 1rem' }}>{totalPages > 0 ? `Page ${number + 1} of ${totalPages}` : `Page ${number + 1}`}</span>
                    {number + 1 < totalPages && <Link to={`?page=${number + 1}`}>Next</Link>}
                </nav>
            )}
            <Link style={{ display: 'inline-block', marginTop: '1rem'}} to="/">Back to Home</Link>
        </section>
    );
}