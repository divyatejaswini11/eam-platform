import React, { useState } from "react";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Student from "./pages/Student";

function App() {
  const [userRole, setUserRole] = useState(null);

  const [events, setEvents] = useState([
    { id: 1, title: "Football Match", description: "Inter college football", date: "10 March 2026" },
    { id: 2, title: "Coding Contest", description: "Hackathon event", date: "15 March 2026" }
  ]);

  return (
    <div>
      {userRole === null && <Login onLogin={setUserRole} />}

      {userRole === "admin" && (
        <Admin
          onLogout={() => setUserRole(null)}
          events={events}
          setEvents={setEvents}
        />
      )}

      {userRole === "student" && (
        <Student
          onLogout={() => setUserRole(null)}
          events={events}
        />
      )}
    </div>
  );
}

export default App;