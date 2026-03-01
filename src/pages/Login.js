import React, { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
      onLogin("admin");
    } else if (username === "student" && password === "1111") {
      onLogin("student");
    } else {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <h2>🎯 FEDF-1 Event System</h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        <p className="login-hint">
          Admin: admin / 1234 <br />
          Student: student / 1111
        </p>
      </div>
    </div>
  );
}

export default Login;