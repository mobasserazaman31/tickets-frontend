import apiClient from "./apiClient";
import type { LoaderFunctionArgs } from "react-router";
import { initializeKeycloak } from "../auth/initializeKeycloak";
import keycloak from "../auth/keycloak";
import { dashboards } from "../auth/dashboardRoles";

export type Ticket = {
    id: string,
    status: string,
    ticketType: { id: string, eventName: string, name: string, price: number },
}

export type TicketsPage = {
    content: Ticket[],
    number: number,
    size: number,
    totalPages: number
}

export type TicketDetails = {
    id: string,
    status: string,
    price: number,
    description: string,
    eventName: string,
    eventVenue: string,
    eventStart: string,
    eventEnd: string,
    eventTimeZone: string,
};

export async function purchaseTicket(ticketTypeId: string): Promise<void> {
    const response = await apiClient.post(`/api/v1/ticket-types/${encodeURIComponent(ticketTypeId)}/purchase`);
    return response.data;
}

export async function getMyTickets(page: number, size: number): Promise<TicketsPage> {
    const response = await apiClient.get<TicketsPage>('/api/v1/tickets', {
        params: {
            page,
            size
        }
    })
    return response.data;
}

export async function getTicketById(ticketId: string, signal?: AbortSignal): Promise<TicketDetails> {
    const response = await apiClient.get<TicketDetails>(`/api/v1/tickets/${encodeURIComponent(ticketId)}`, { signal });
    return response.data;
}

export async function getTicketQrCode(ticketId: string, signal?: AbortSignal): Promise<Blob> {
    const response = await apiClient.get<Blob>(`/api/v1/tickets/${encodeURIComponent(ticketId)}/qr-codes`, {
        responseType: 'blob',
        signal,
    });
    if (!response.data.type.startsWith('image/') || response.data.size === 0) {
        throw new Error('The ticket QR code response is not a valid image.');
    }
    return response.data;
}

export async function ticketDetailsLoader({ params, request }: LoaderFunctionArgs) {
    const ticketId = params.ticketId;
    if (!ticketId) throw new Response('Ticket ID is required', { status: 400 });
    await initializeKeycloak();
    if (!keycloak.authenticated || !keycloak.realmAccess?.roles.includes(dashboards.attendee.role)) return null;

    const [ticket, qrCode] = await Promise.all([
        getTicketById(ticketId, request.signal),
        getTicketQrCode(ticketId, request.signal),
    ]);
    return { ticket, qrCode };
}

export async function myTicketsLoader({ request }: LoaderFunctionArgs) {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page") ?? 0);
    const size = Number(url.searchParams.get("size") ?? 5);
    return getMyTickets(page, size);
}