import { Link } from "react-router";
import defaultImage from "../assets/defaultEventImage.png";

function truncateText(text, maxLength = 150) {
  if (!text || text.length <= maxLength) return text || "";
  return `${text.slice(0, maxLength).trimEnd()}...`;
}

export default function EventCard({ event }) {
  const imageSrc = event.image_url || defaultImage;
  const formattedDate = new Date(event.event_date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedTime = new Date(
    `1970-01-01T${event.event_time}`,
  ).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  const locationDetails = [
    event.location_name,
    [event.city, event.state].filter(Boolean).join(", "),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="event-card">
      <Link
        className="event-card-image-link"
        to={`/events/${event.id}`}
        aria-label={`View details for ${event.title}`}
      >
        <img src={imageSrc} alt={event.title} />
      </Link>
      <div className="event-card-body">
        <h2 className="event-card-title">
          <Link to={`/events/${event.id}`}>{event.title}</Link>
        </h2>
        <p className="event-card-description">
          {truncateText(event.description)}
        </p>
        <ul className="event-card-meta" aria-label="Event details">
          <li>
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>
            <time dateTime={event.event_date}>{formattedDate}</time>
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>{locationDetails || "Location details unavailable"}</span>
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            <time dateTime={event.event_time}>{formattedTime}</time>
          </li>
        </ul>
        <p className={`event-status ${event.is_free ? "free" : "paid"}`}>
          {event.is_free ? "Free Event" : "Paid Event"}
        </p>
      </div>
    </article>
  );
}
