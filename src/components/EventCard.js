import React from "react";

function EventCard({ event, onRegister, onDelete, onEdit, isAdmin, registered }) {
  return (
    <div className="card">
      <h3>{event.title}</h3>
      <p>{event.description}</p>
      <p><b>Date:</b> {event.date}</p>

      {isAdmin && (
        <div>
          <button onClick={() => onEdit(event)}>Edit</button>
          <button onClick={() => onDelete(event.id)}>Delete</button>
        </div>
      )}

      {onRegister && (
        <button
          disabled={registered}
          onClick={() => onRegister(event.id)}
        >
          {registered ? "Registered" : "Register"}
        </button>
      )}
    </div>
  );
}

export default EventCard;