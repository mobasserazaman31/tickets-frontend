import { Link, useLoaderData } from "react-router";
import type { TicketsPage } from "../api/ticket";
import { dashboards } from "../auth/dashboardRoles";

export default function MyTicketsPage() {

    const { content, totalPages, number } = useLoaderData() as TicketsPage;
    return (
        <section className="tickets container">
            <h1>My Tickets</h1>
            {content.length === 0 && <p>You currently have no tickets.</p>}
            <ul className="tickets-list">
                {content.map(ticket => (
                    <li className="ticket-card" key={ticket.id}>
                        <h2><Link to={`/my-tickets/${encodeURIComponent(ticket.id)}`}>{ticket.ticketType.eventName}</Link></h2>
                        <p>Type: {ticket.ticketType.name}</p>
                        <p>Price: {ticket.ticketType.price}</p>
                        <p>Status: {ticket.status}</p>
                    </li>
                ))}
            </ul>
            {(totalPages > 1 || number > 0) && <nav className="pagination" aria-label="Ticket pages">
                {number > 0 && <Link to={`?page=${number - 1}`}>Previous</Link>}
                <span>{totalPages > 0 ? `Page ${number + 1} of ${totalPages}` : `Page ${number + 1}`}</span>
                {number + 1 < totalPages && <Link to={`?page=${number + 1}`}>Next</Link>}
            </nav>}
            <Link className="button button-secondary tickets-home" to={'/'}>Back</Link>
        </section>
    );
}