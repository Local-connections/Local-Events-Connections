import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import { getEvents } from "../api/events";
import EventCard from "../Components/EventCard";

export default function MyEvents() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    async function loadMyEvents() {
      try {
        const allEvents = await getEvents();
        const myEvents = allEvents.filter(
          (event) => Number(event.organizer_id) === Number(user.id)
        );
        setEvents(myEvents);
      } catch (error) {
        console.error("Failed to load my events:", error);
      }
    }

    if (user?.id) {
      loadMyEvents();
    }
  }, [user?.id]);

  if (!user) {
    return <p>Please log in to see your events.</p>;
  }

  return (
    <div className="my-events-page">
      <div className="my-events-header">
        <div>
          <h2>My Events</h2>
          <p>View and manage the events you have created.</p>
        </div>
        <Link className="create-event-button" to="/events/create">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>Create an event</span>
        </Link>
      </div>

      {events.length === 0 ? (
        <section className="my-events-empty">
          <div className="my-events-empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18M12 14v4M10 16h4" />
            </svg>
          </div>
          <h3>No events yet</h3>
          <p>Your events will appear here after you create one.</p>
          <Link className="create-event-button" to="/events/create">
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span>Create your first event</span>
          </Link>
        </section>
      ) : (
        <div className="my-events-grid">
          {events.map((event) => (
            <section key={event.id} className="my-event-item" aria-label={`Your event: ${event.title}`}>
              <EventCard event={event} />
              <div className="my-event-actions">
                <Link className="manage-event-button" to={`/events/${event.id}/manage`}>
                  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                  </svg>
                  <span className="manage-event-title">Manage event: {event.title}</span>
                </Link>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
