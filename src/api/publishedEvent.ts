import apiClient from './apiClient'
import type { LoaderFunctionArgs } from 'react-router'

export type PublishedEvent = {
  id: string
  name: string
  start: string
  end: string
  timeZone: string
  venue: string
  ticketTypes?: TicketType[]
}

export type TicketType = {
  id: string,
  name: string,
  price: number,
  description: string,
}

export type PublishedEventsPage = {
  content: PublishedEvent[]
  number: number
  size: number
  totalPages: number
}

export async function getPublishedEvents(page = 0, size = 5): Promise<PublishedEventsPage> {
  const response = await apiClient.get<PublishedEventsPage>('/api/v1/published-events', {
    params: { page, size }
  })
  return response.data
}

export async function getPublishedEventById(eventId: string): Promise<PublishedEvent> {
  const response = await apiClient.get<PublishedEvent>(`/api/v1/published-events/${encodeURIComponent(eventId)}`)
  return response.data
}

export async function publishedEventsLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page") ?? 0);
  const size = Number(url.searchParams.get("size") ?? 5);
  return getPublishedEvents(page, size)
}

export async function publishedEventLoader({ params }: LoaderFunctionArgs) {
  const eventId = params.eventId;
  if (!eventId) throw new Response('Event ID is required', { status: 400 });
  return getPublishedEventById(eventId);
}
