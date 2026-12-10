import { useState, useEffect } from "react";
import { getCategories } from "../api/events";

export default function EventForm({
  onSubmit,
  initialData = {},
  buttonText = "Create Event",
}) {
  const [categoriesList, setCategoriesList] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(
  initialData.category_ids || []
    );
  
  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getCategories();
        setCategoriesList(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    }

    fetchCategories();
  }, []);

  function handleCategoryChange(categoryId) {
    setSelectedCategories((previous) =>
      previous.includes(categoryId)
        ? previous.filter((id) => id !== categoryId)
        : [...previous, categoryId]
    );
}

  const [isFree, setIsFree] = useState(initialData.is_free ?? null);

  const [ticketTypes, setTicketTypes] = useState(
    initialData.ticket_types?.length > 0
      ? initialData.ticket_types
      : [
          {
            name: "",
            price: "",
            quantity: "",
          },
        ],
  );

  function addTicketType() {
    setTicketTypes([
      ...ticketTypes,
      {
        name: "",
        price: "",
        quantity: "",
      },
    ]);
  }

  function removeTicketType(index) {
    setTicketTypes(ticketTypes.filter((_, i) => i !== index));
  }

  function handleTicketChange(index, field, value) {
    const updatedTickets = [...ticketTypes];

    updatedTickets[index] = {
      ...updatedTickets[index],
      [field]: value,
    };

    setTicketTypes(updatedTickets);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const eventData = {
      title: formData.get("title"),
      description: formData.get("description"),
      event_date: formData.get("event_date"),
      event_time: formData.get("event_time"),
      image_url: formData.get("image_url") || null,
      is_free: isFree,
      category_ids: selectedCategories,
    };

    if (isFree === false) {
      eventData.ticket_types = ticketTypes.map((ticket) => ({
      id: ticket.id,
      name: ticket.name,
      price: Number(ticket.price),
      quantity: Number(ticket.quantity),
    }));
    }

    const locationData = {
      name: formData.get("address"),
      address: formData.get("address"),
      city: formData.get("city"),
      state: formData.get("state"),
      zip: formData.get("zip"),
    };

    onSubmit(eventData, locationData);
  }

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <section className="event-form-section" aria-labelledby="event-details-heading">
        <div className="event-form-section-heading">
          <span className="event-form-step">1</span>
          <div>
            <h2 id="event-details-heading">Event details</h2>
            <p>Give your event a clear name and description.</p>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="title">Event name</label>
          <input
            id="title"
            type="text"
            name="title"
            defaultValue={initialData.title || ""}
            placeholder="e.g. Downtown Summer Market"
            autoComplete="off"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            defaultValue={initialData.description || ""}
            placeholder="What can guests expect? Include useful details about the event."
            required
          />
        </div>

        <fieldset className="category-fieldset">
          <legend>Categories <span>(choose any that fit)</span></legend>
          <div className="category-options">
            {categoriesList.map((category) => (
              <label key={category.id} className="category-choice">
                <input
                  type="checkbox"
                  value={category.id}
                  checked={selectedCategories.includes(category.id)}
                  onChange={() => handleCategoryChange(category.id)}
                />
                <span>{category.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      <section className="event-form-section" aria-labelledby="event-schedule-heading">
        <div className="event-form-section-heading">
          <span className="event-form-step">2</span>
          <div>
            <h2 id="event-schedule-heading">Date and time</h2>
            <p>When should guests arrive?</p>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="event_date">Event date</label>
            <input
              id="event_date"
              type="date"
              name="event_date"
              defaultValue={initialData.event_date ? initialData.event_date.slice(0, 10) : ""}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="event_time">Start time</label>
            <input
              id="event_time"
              type="time"
              name="event_time"
              defaultValue={initialData.event_time ? initialData.event_time.slice(0, 5) : ""}
              required
            />
          </div>
        </div>
      </section>

      <section className="event-form-section" aria-labelledby="event-location-heading">
        <div className="event-form-section-heading">
          <span className="event-form-step">3</span>
          <div>
            <h2 id="event-location-heading">Location</h2>
            <p>Add the address guests should use.</p>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="address">Street address or venue</label>
          <input
            id="address"
            type="text"
            name="address"
            defaultValue={initialData.address || ""}
            autoComplete="street-address"
            placeholder="e.g. 123 Main Street or Riverfront Park"
            required
          />
        </div>
        <div className="location-row">
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input id="city" type="text" name="city" defaultValue={initialData.city || ""} autoComplete="address-level2" required />
          </div>
          <div className="form-group">
            <label htmlFor="state">State</label>
            <input id="state" type="text" name="state" defaultValue={initialData.state || ""} autoComplete="address-level1" required />
          </div>
          <div className="form-group">
            <label htmlFor="zip">ZIP code</label>
            <input id="zip" type="text" name="zip" defaultValue={initialData.zip || ""} autoComplete="postal-code" inputMode="numeric" required />
          </div>
        </div>
      </section>

      <section className="event-form-section" aria-labelledby="event-image-heading">
        <div className="event-form-section-heading">
          <span className="event-form-step">4</span>
          <div>
            <h2 id="event-image-heading">Event image <span>(optional)</span></h2>
            <p>Add a link to an image that represents your event.</p>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="image_url">Image URL</label>
          <input
            id="image_url"
            type="url"
            name="image_url"
            defaultValue={initialData.image_url || ""}
            placeholder="https://example.com/image.jpg"
            inputMode="url"
          />
        </div>
      </section>

      <fieldset className="event-type-section">
        <legend>5. Admission</legend>
        <p>Is this event free or will guests need to buy a ticket?</p>
        <div className="event-type-options">
          <label className={`event-type-choice ${isFree === true ? "selected" : ""}`}>
            <input
              type="radio"
              name="event_type"
              value="free"
              checked={isFree === true}
              onChange={() => setIsFree(true)}
              required
            />
            <span><strong>Free event</strong><small>No ticket price</small></span>
          </label>
          <label className={`event-type-choice ${isFree === false ? "selected" : ""}`}>
            <input
              type="radio"
              name="event_type"
              value="paid"
              checked={isFree === false}
              onChange={() => setIsFree(false)}
              required
            />
            <span><strong>Paid event</strong><small>Set ticket options below</small></span>
          </label>
        </div>
      </fieldset>

      {isFree === false && (
        <section className="ticket-section" aria-labelledby="ticket-section-heading">
          <div className="ticket-section-header">
            <div>
              <h2 id="ticket-section-heading">Ticket options</h2>
              <p>Add a name, price, and available quantity for each option.</p>
            </div>

            <button
              className="add-ticket-btn"
              type="button"
              onClick={addTicketType}
            >
              + Add Ticket
            </button>
          </div>

          {ticketTypes.map((ticket, index) => (
            <div className="ticket-form-card" key={index}>
              <div className="ticket-card-header">
                <h4>Ticket Type {index + 1}</h4>

                {ticketTypes.length > 1 && (
                  <button
                    className="remove-ticket-btn"
                    type="button"
                    onClick={() => removeTicketType(index)}
                    aria-label={`Remove ticket type ${index + 1}`}
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="ticket-input-row">
                <div className="form-group">
                  <label htmlFor={`ticket-name-${index}`}>Ticket name</label>
                  <input
                    id={`ticket-name-${index}`}
                    type="text"
                    value={ticket.name}
                    onChange={(event) =>
                      handleTicketChange(
                        index,
                        "name",
                        event.target.value,
                      )
                    }
                    placeholder="General Admission"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor={`ticket-price-${index}`}>Price per ticket</label>
                  <input
                    id={`ticket-price-${index}`}
                    type="number"
                    value={ticket.price}
                    onChange={(event) =>
                      handleTicketChange(
                        index,
                        "price",
                        event.target.value,
                      )
                    }
                    min="0"
                    step="0.01"
                    placeholder="20.00"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor={`ticket-quantity-${index}`}>Available quantity</label>
                  <input
                    id={`ticket-quantity-${index}`}
                    type="number"
                    value={ticket.quantity}
                    onChange={(event) =>
                      handleTicketChange(
                        index,
                        "quantity",
                        event.target.value,
                      )
                    }
                    min="0"
                    step="1"
                    placeholder="100"
                    required
                  />
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      <button className="event-submit-btn" type="submit">
        {buttonText}
      </button>
    </form>
  );
}
