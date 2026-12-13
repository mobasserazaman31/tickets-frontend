import { createBrowserRouter } from 'react-router'
import ErrorPage from './pages/ErrorPage'
import { myTicketsLoader, ticketDetailsLoader } from './api/ticket'
import { createEventAction, eventsLoader, eventLoader } from './api/event'
import EventDetailsPage from './pages/EventDetailsPage'
import TicketDetailsPage from './pages/TicketDetailsPage'
import TicketDetailsError from './pages/TicketDetailsError'
import MyTicketsPage from './pages/MyTicketsPage'
import { publishedEventLoader } from './api/publishedEvent'
import App from './App'
import Navbar from './components/Navbar'
import CreateEventPage from './pages/CreateEventPage'
import HomePage from './pages/HomePage'
import PlaceholderPage from './pages/PlaceholderPage'
import { publishedEventsLoader } from './api/publishedEvent'
import PublishedEventsPage from './pages/PublishedEventsPage'
import PublishedEventsError from './pages/PublishedEventsError'
import PublishedEventPage from './pages/PublishedEventPage'
import OrganizerDashboard from './pages/OrganizerDashboard'
import AttendeeDashboard from './pages/AttendeeDashboard'
import RequireRole from './auth/RequireRole'
import { dashboards } from './auth/dashboardRoles'
import MyEventsPage from './pages/MyEventsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    hydrateFallbackElement: (
      <>
        <Navbar />
        <main className="container"><p role="status">Loading page...</p></main>
      </>
    ),
    children: [
      { index: true, Component: HomePage },
      {
        path: 'events',
        Component: PublishedEventsPage,
        loader: publishedEventsLoader,
        errorElement: <PublishedEventsError backTo="/" backLabel="Back to home" />,
      },
      {
        path: 'my-events/:eventId',
        loader: eventLoader,
        Component: EventDetailsPage,
        errorElement: <PublishedEventsError backTo="/events" backLabel="Back to events" />,
      },
      { path: 'create-event', Component: CreateEventPage, action: createEventAction },
      { path: 'my-events', loader: eventsLoader, Component: MyEventsPage, errorElement: <ErrorPage backTo="/" backLabel="Back to home" /> },
      {
        path: 'events/:eventId',
        loader: publishedEventLoader,
        Component: PublishedEventPage,
        errorElement: <PublishedEventsError backTo="/events" backLabel="Back to events" />,
      },
      { path: 'my-tickets', loader: myTicketsLoader, Component: MyTicketsPage, errorElement: <PublishedEventsError backTo="/my-tickets" backLabel="Back to my tickets" /> },
      { path: 'my-tickets/:ticketId', loader: ticketDetailsLoader, Component: TicketDetailsPage, errorElement: <ErrorPage backTo="/my-tickets" backLabel="Back to my tickets" /> },
      {
        path: '*',
        element: <PlaceholderPage eyebrow="NOT FOUND" title="This page isn’t here." text="Let’s get you back to somewhere good." />,
      },
    ],
  },
])
