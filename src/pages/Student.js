import React, { useState } from "react";
import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";

function Student({ onLogout, events }) {
  const [registered, setRegistered] = useState([]);

  const handleRegister = (id) => {
    if (!registered.includes(id)) {
      setRegistered([...registered, id]);
    }
  };

  return (
    <div className="student-bg">
      <Navbar />
      <div className="container">
        <h2 className="title">Student Dashboard 🎓</h2>
        <button className="logout" onClick={onLogout}>Logout</button>

        <div className="event-list">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onRegister={handleRegister}
              registered={registered.includes(event.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Student;