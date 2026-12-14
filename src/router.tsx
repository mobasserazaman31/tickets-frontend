import { createBrowserRouter } from 'react-router'
import { myTicketsLoader, ticketDetailsLoader } from './api/ticket'
import { createEventAction, eventsLoader } from './api/event'
import TicketDetailsPage from './pages/TicketDetailsPage'
import MyTicketsPage from './pages/MyTicketsPage'
import { publishedEventLoader } from './api/publishedEvent'
import App from './App'
import Navbar from './components/Navbar'
import CreateEventPage from './pages/CreateEventPage'
import HomePage from './pages/HomePage'
import PlaceholderPage from './pages/PlaceholderPage'
import { publishedEventsLoader } from './api/publishedEvent'
import PublishedEventsPage from './pages/PublishedEventsPage'
import ErrorPage from './pages/ErrorPage'
import PublishedEventPage from './pages/PublishedEventPage'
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
        errorElement: <ErrorPage/>,
      },
      { path: 'create-event', Component: CreateEventPage, action: createEventAction },
      { path: 'my-events', loader: eventsLoader, Component: MyEventsPage, errorElement: <ErrorPage/> },
      {
        path: 'events/:eventId',
        loader: publishedEventLoader,
        Component: PublishedEventPage,
        errorElement: <ErrorPage/>,
      },
      { path: 'my-tickets', loader: myTicketsLoader, Component: MyTicketsPage, errorElement: <ErrorPage/> },
      { path: 'my-tickets/:ticketId', loader: ticketDetailsLoader, Component: TicketDetailsPage, errorElement: <ErrorPage /> },
      {
        path: '*',
        element: <PlaceholderPage eyebrow="NOT FOUND" title="This page isn’t here." text="Let’s get you back to somewhere good." />,
      },
    ],
  },
])
