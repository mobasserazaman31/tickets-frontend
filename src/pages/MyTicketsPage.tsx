import { Link, useLoaderData } from "react-router";
import type { TicketsPage } from "../api/ticket";

export default function MyTicketsPage() {

    const { content, totalPages, number } = useLoaderData() as TicketsPage;
    return (
        <section style={{margin: '1rem'}}>
            <h3>My Tickets</h3>
            {content.length === 0 && <p>You currently have no tickets.</p>}
            <ul style={{ listStyle: 'none', display: 'flex', gap: '1rem'}}>
                {content.map(ticket => (
                    <li style={{ border: '1px solid #ccc', padding: '1rem', width: '200px' }} key={ticket.id}>
                        <h4><Link style={{textDecoration: 'none'}} to={`/my-tickets/${encodeURIComponent(ticket.id)}`}>{ticket.ticketType.eventName}</Link></h4>
                        <p>{ticket.ticketType.name}</p>
                        <p>{ticket.status}</p>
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