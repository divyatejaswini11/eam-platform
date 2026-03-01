import React, { useState } from "react";
import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";

function Admin({ onLogout, events, setEvents }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  const busyDates = events.map(event => event.date);

  const handleSave = () => {
    if (!title || !description || !date) {
      alert("Please fill all fields");
      return;
    }

    if (!editingId && busyDates.includes(date)) {
      alert("This date is already booked ❌");
      return;
    }

    if (editingId) {
      const updated = events.map(event =>
        event.id === editingId
          ? { ...event, title, description, date }
          : event
      );
      setEvents(updated);
      setEditingId(null);
    } else {
      const newEvent = {
        id: Date.now(),
        title,
        description,
        date
      };
      setEvents([...events, newEvent]);
    }

    setTitle("");
    setDescription("");
    setDate("");
  };

  const handleDelete = (id) => {
    setEvents(events.filter(event => event.id !== id));
  };

  const handleEdit = (event) => {
    setTitle(event.title);
    setDescription(event.description);
    setDate(event.date);
    setEditingId(event.id);
  };

  return (
    <div className="admin-bg">
      <Navbar />
      <div className="container">
        <h2 className="title">Admin Dashboard 👑</h2>
        <button className="logout" onClick={onLogout}>Logout</button>

        <div className="form colorful-form">
          <input
            placeholder="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button onClick={handleSave}>
            {editingId ? "Update Event" : "Add Event"}
          </button>
        </div>

        <div className="calendar-box">
          <h3>📅 Busy Dates</h3>
          {busyDates.length === 0 && <p>No events yet</p>}
          {busyDates.map((d, index) => (
            <span key={index} className="busy-date">{d}</span>
          ))}
        </div>

        <div className="event-list">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onDelete={handleDelete}
              onEdit={handleEdit}
              isAdmin={true}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Admin;