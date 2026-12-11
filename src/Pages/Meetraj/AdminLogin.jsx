import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../Style/Meetraj/Auth.css";
import "../../Style/Meetraj/AdminLogin.css";
import supabase from "../../config/supabase";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleAdminLogin(e) {
    e.preventDefault();
    setError("");

    // Public demo credentials - not real admin security
    if (
      email.trim().toLowerCase() === "admin@iapes.com" &&
      password === "Admin@123"
    ) {
      navigate("/admin");
    } else {
      setError("Invalid demo administrator credentials.");
    }
  }

  return (
    <div className="iap-auth-page admin-login-page">

      <div className="iap-admin-login-card">

        <div className="iap-admin-login-heading">

          <div className="iap-admin-shield">
            <i className="bi bi-shield-lock-fill"></i>
          </div>

          <span className="iap-auth-tag">
            IAPES ADMIN PORTAL
          </span>

          <h1>Admin Login</h1>

          <p>
            Sign in to manage the internship platform.
          </p>

        </div>

        <form onSubmit={handleAdminLogin}>

          <div className="iap-auth-field">
            <label htmlFor="admin-email">
              Administrator Email
            </label>

            <div className="iap-auth-input">
              <i className="bi bi-envelope"></i>

              <input
                id="admin-email"
                type="email"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="iap-auth-field">
            <label htmlFor="admin-password">Password</label>

            <div className="iap-auth-input">
              <i className="bi bi-lock"></i>

              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="iap-password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={`bi bi-${showPassword ? "eye-slash" : "eye"}`}></i>
              </button>
            </div>
          </div>

          {error && (
            <div className="iap-auth-error" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="iap-auth-submit">
            <i className="bi bi-shield-check"></i>
            Access Dashboard
          </button>

        </form>

        <div className="iap-login-info">
  <div className="iap-info-icon">
    <i className="bi bi-shield-lock-fill"></i>
  </div>

  <div className="iap-info-content">
    <h4>Administrator Access</h4>

    <p>
      This portal is intended for authorized
      administrators only.
    </p>

    <Link to="/contact">
      Contact Administrator
      <i className="bi bi-arrow-right"></i>
    </Link>
  </div>
</div>

        <div className="iap-admin-security">
          <i className="bi bi-info-circle"></i>
          Frontend demonstration portal
        </div>

        <Link to="/" className="iap-auth-back">
          <i className="bi bi-arrow-left"></i> Back to Website
        </Link>

      </div>
    </div>
  );
}

export default AdminLogin;