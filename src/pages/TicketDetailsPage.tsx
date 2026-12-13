import { useEffect, useRef, useState } from "react";
import { Link, useLoaderData } from "react-router";
import type { ticketDetailsLoader } from "../api/ticket";
import { formatDate } from "../utils/formatDate";

export default function TicketDetailsPage() {
    const data = useLoaderData<typeof ticketDetailsLoader>();

    if (!data) return (
        <section className="ticket-details container">
            <p role="alert">Ticket details are unavailable. Please sign in again.</p>
            <Link className="button button-secondary" to="/my-tickets">Back to tickets</Link>
        </section>
    );
    return <TicketDetails ticket={data.ticket} qrCode={data.qrCode} />;
}

function TicketDetails({ ticket, qrCode }: NonNullable<Awaited<ReturnType<typeof ticketDetailsLoader>>>) {
    const imageRef = useRef<HTMLImageElement>(null);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const url = URL.createObjectURL(qrCode);
        const image = imageRef.current;
        if (image) image.src = url;
        return () => URL.revokeObjectURL(url);
    }, [qrCode]);

    return (
        <section className="ticket-details container">
            <h1>Ticket Details</h1>
            <div className="ticket-details-card">
                <dl className="ticket-details-list">
                    <div><dt>Event</dt><dd>{ticket.eventName}</dd></div>
                    <div><dt>Venue</dt><dd>{ticket.eventVenue}</dd></div>
                    <div><dt>Start</dt><dd><time dateTime={ticket.eventStart}>{formatDate(ticket.eventStart, ticket.eventTimeZone)}</time></dd></div>
                    <div><dt>End</dt><dd><time dateTime={ticket.eventEnd}>{formatDate(ticket.eventEnd, ticket.eventTimeZone)}</time></dd></div>
                    <div><dt>Time zone</dt><dd>{ticket.eventTimeZone}</dd></div>
                    <div><dt>Status</dt><dd>{ticket.status}</dd></div>
                    <div><dt>Price</dt><dd>{ticket.price}</dd></div>
                    <div><dt>Description</dt><dd>{ticket.description}</dd></div>
                    <div><dt>Ticket ID</dt><dd>{ticket.id}</dd></div>
                </dl>
                <div className="ticket-qr-section">
                    <img ref={imageRef} className="ticket-qr" alt="QR code for this ticket" onLoad={() => setImageError(false)} onError={() => setImageError(true)} />
                    {imageError && <p role="alert">Could not display the ticket QR code.</p>}
                </div>
            </div>
            <Link className="button button-secondary" to="/my-tickets">Back</Link>
        </section>
    );
}