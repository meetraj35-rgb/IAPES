import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../Style/Meetraj/Auth.css";
import "../../Style/Meetraj/InternLogin.css";

function InternLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    setError("");

    // Demo login credentials

    if (
      email.trim().toLowerCase() === "intern@iapes.com" &&
      password === "Intern@123"
    ) {
      navigate("/intern-module");
    } else {
      setError("Invalid demo email or password.");
    }
  }

  return (
    <div className="iap-auth-page intern-login-page">

      <div className="iap-auth-container">

        {/* Left Section With Background Image */}

       <div
        className="iap-auth-left intern-login-image"
        style={{
          backgroundImage: `
            linear-gradient(
            90deg,
          rgba(13, 28, 38, 1) 0%,
          rgba(13, 28, 38, 0.75) 45%,
          rgba(13, 28, 38, 0.90) 100%
        ),
        url("${process.env.PUBLIC_URL}/images/intern-login-bg.png")
    `
        }}
      > 

          <div className="iap-auth-logo">

            <img
              src={`${process.env.PUBLIC_URL}/images/iapes-logo.png`}
              alt="IAPES Logo"
            />

          </div>

          <span className="iap-auth-tag">
            INTERN PORTAL
          </span>

          <h1>
            Welcome to IAPES.
            <span>Learn. Work. Grow.</span>
          </h1>

          <p>
            Access your internship workspace and manage
            your professional journey.
          </p>

          <div className="iap-auth-features">

            {[
              "Daily Attendance",
              "Project Management",
              "Daily Work Logbook",
              "Tasks & Evaluations",
              "Internship Certificates",
            ].map((item) => (

              <div key={item}>
                <i className="bi bi-check-circle-fill"></i>
                {item}
              </div>

            ))}

          </div>

        </div>


        {/* Right Login Section */}

        <div className="iap-auth-right">

          <div className="iap-auth-form-icon">
            <i className="bi bi-person-circle"></i>
          </div>

          <h2>Intern Login</h2>

          <p>
            Sign in to access your intern workspace.
          </p>

          <form onSubmit={handleLogin}>

            {/* Email Address */}

            <div className="iap-auth-field">

              <label htmlFor="intern-email">
                Email Address
              </label>

              <div className="iap-auth-input">

                <i className="bi bi-envelope"></i>

                <input
                  id="intern-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />

              </div>

            </div>


            {/* Password */}

            <div className="iap-auth-field">

              <label htmlFor="intern-password">
                Password
              </label>

              <div className="iap-auth-input">

                <i className="bi bi-lock"></i>

                <input
                  id="intern-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="iap-password-toggle"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >

                  <i
                    className={`bi bi-${
                      showPassword ? "eye-slash" : "eye"
                    }`}
                  ></i>

                </button>

              </div>

            </div>


            {/* Error Message */}

            {error && (
              <div
                className="iap-auth-error"
                role="alert"
              >
                {error}
              </div>
            )}


            {/* Sign In Button */}

            <button
              type="submit"
              className="iap-auth-submit"
            >
              Sign In
              <i className="bi bi-arrow-right"></i>
            </button>

          </form>


          {/* Register Link */}

          <div className="iap-auth-bottom">

            Don't have an account?{" "}

            <Link to="/intern-register">
              Register Now
            </Link>

          </div>


          {/* Contact Support Card */}

          <div className="iap-login-info">

            <div className="iap-info-icon">
              <i className="bi bi-headset"></i>
            </div>

            <div className="iap-info-content">

              <h4>Need help signing in?</h4>

              <p>
                Contact our support team for assistance
                with your intern account.
              </p>

              <Link to="/contact">
                Contact Support
                <i className="bi bi-arrow-right"></i>
              </Link>

            </div>

          </div>


          {/* Back To Home */}

          <Link to="/" className="iap-auth-back">

            <i className="bi bi-arrow-left"></i>
            Back to Home

          </Link>

        </div>

      </div>

    </div>
  );
}

export default InternLogin;