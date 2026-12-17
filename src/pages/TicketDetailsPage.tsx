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
        <section style={{margin: '1rem'}}>
            <h3>Ticket Details</h3>
            <div style={{ border: '1px solid #ccc', padding: '1rem', width: '300px', height: '400px' }}>
                <div >
                    <h4>{ticket.eventName}</h4>
                    <p>{ticket.eventVenue}</p>
                    <time dateTime={ticket.eventStart}>{formatDate(ticket.eventStart, ticket.eventTimeZone)} - {formatDate(ticket.eventEnd, ticket.eventTimeZone)} {ticket.eventTimeZone}</time>
                    <p>{ticket.price} USD</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img ref={imageRef} alt="QR code for this ticket" onLoad={() => setImageError(false)} onError={() => setImageError(true)} />
                    {imageError && <p role="alert">Could not display the ticket QR code.</p>}
                </div>
            </div>
            <Link style={{ marginTop: '1rem', display: 'inline-block' }} to="/my-tickets">Back</Link>
        </section>
    );
}