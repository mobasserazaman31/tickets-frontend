import { isAxiosError } from "axios";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import apiClient from "./apiClient";
import { initializeKeycloak } from "../auth/initializeKeycloak";
import keycloak from "../auth/keycloak";

export type TicketType = {
    id: string;
    name: string;
    price: number;
    description: string;
    totalAvailable: number;
    createdAt?: string;
    updatedAt?: string;
};

export type Event = {
    id: string;
    name: string;
    start: string;
    end: string;
    timeZone: string;
    venue: string;
    status: string;
    ticketTypes: TicketType[];
    createdAt?: string;
    updatedAt?: string;
};

export interface CreateEventRequestDto {
    name: string;
    start: string;
    end: string;
    timeZone: string;
    venue: string;
    status: string;
    ticketTypes: {
        name: string;
        price?: number;
        totalAvailable?: number;
    }[]
}

export type EventsPage = {
    content: Event[];
    totalPages: number;
    number: number;
    size: number;
}

export async function createEvent(event: CreateEventRequestDto): Promise<Event> {
    const response = await apiClient.post<Event>('api/v1/events', event);
    return response.data;
}

export async function createEventAction({ request }: ActionFunctionArgs) {
    try {
        const formData = await request.formData();
        const names = formData.getAll("ticketTypeName") as string[];
        const prices = formData.getAll("ticketTypePrice") as string[];
        const totalAvailables = formData.getAll("ticketTypeTotalAvailable") as string[];

        const ticketTypes = names.map((name, index) => {
            const price = prices[index];
            const totalAvailable = totalAvailables[index];
            return {
                name,
                price: price === "" ? undefined : Number(price),
                totalAvailable: totalAvailable === "" ? undefined : Number(totalAvailable),
            };
        });

        const event: CreateEventRequestDto = {
            name: formData.get("name") as string,
            start: formData.get("start") as string,
            end: formData.get("end") as string,
            timeZone: formData.get("timeZone") as string,
            venue: formData.get("venue") as string,
            status: formData.get("status") as string,
            ticketTypes: ticketTypes.map(tt => ({
                name: tt.name,
                price: tt.price,
                totalAvailable: tt.totalAvailable
            })),
        };
        console.log(event);

        await initializeKeycloak();
        if (!keycloak.authenticated) return { error: "Please sign in before creating an event." };
        return await createEvent(event);
    } catch (error) {
        if (isAxiosError(error)) {
            return { error: error.response
                ? `Could not create the event. The server returned HTTP ${error.response.status}.`
                : "Could not reach the server. Please try again." };
        }
        return { error: error instanceof Error ? error.message : "Could not create the event. Please try again." };
    }
}

export async function getEvents(page: number = 0, size: number = 5): Promise<EventsPage> {
    const response = await apiClient.get<EventsPage>('api/v1/events', {
        params: {
            page,
            size
        }
    });

    return response.data;
}

export async function getEventById(eventId: string): Promise<Event> {
    const response = await apiClient.get<Event>(`api/v1/events/${eventId}`);
    return response.data;
}

export async function eventsLoader({ request }: LoaderFunctionArgs): Promise<EventsPage> {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page") ?? 0);
    const size = Number(url.searchParams.get("size") ?? 5);

    return getEvents(page, size);
}

export async function eventLoader({ params }: LoaderFunctionArgs): Promise<Event> {
    const eventId = params.eventId as string;
    return getEventById(eventId);
}
