// LoginPage.jsx
import React, { useState } from "react";
import "./Register.css"; // Reuses the premium CSS from your registration flow

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password, rememberMe });
    alert("Login successful (MVP simulation – no real authentication)");
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Welcome Back</h1>
        <p className="progress">Sign in to continue to your account</p>
      </header>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />

          <div className="actions" style={{ margin: "20px 0", borderTop: "none", justifyContent: "space-between" }}>
            <label className="checkbox" style={{ margin: 0 }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>

            <a href="#" style={{ fontSize: "0.875rem", color: "#3b82f6", textDecoration: "none", fontWeight: "500" }}>
              Forgot password?
            </a>
          </div>

          <div className="actions" style={{ marginTop: "32px", borderTop: "none" }}>
            <button type="submit" className="primary">
              Sign In
            </button>
          </div>
        </form>

        <div style={{ textAlign: "center", marginTop: "32px", color: "#64748b", fontSize: "0.95rem" }}>
          New to the platform?{" "}
          <a href="/register" style={{ color: "#3b82f6", textDecoration: "none", fontWeight: "600" }}>
            Create an account
          </a>
        </div>
      </div>

      <footer>
        <p>
          This platform orchestrates international payments through regulated partners.<br />
          No funds are held or moved. This is an MVP with simulated authentication.
        </p>
      </footer>
    </div>
  );
}