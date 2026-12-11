
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../Style/Meetraj/Auth.css";
import "../../Style/Meetraj/InternLogin.css";
import supabase from "../../config/supabase";

function InternLogin() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Intern Login Function

  async function handleLogin(e) {
    e.preventDefault();

    if (loading || resending) return;

    setError("");
    setSuccess("");

    const userEmail = email.trim().toLowerCase();

    if (!userEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: userEmail,
          password: password,
        });

      // Authentication Error

      if (loginError) {
        console.error(
          "Supabase Login Error:",
          loginError.message
        );

        console.error(
          "Supabase Error Code:",
          loginError.code
        );

        if (loginError.code === "invalid_credentials") {
          setError(
            "Invalid email or password. Please check your registered credentials."
          );
        } else if (
          loginError.code === "email_not_confirmed"
        ) {
          setError(
            "Email not verified. Click Resend Verification Email."
          );
        } else if (
          loginError.code === "over_request_rate_limit"
        ) {
          setError(
            "Too many login attempts. Please try again later."
          );
        } else if (
          loginError.code === "user_banned"
        ) {
          setError(
            "Your account has been blocked. Contact admin."
          );
        } else {
          setError(loginError.message);
        }

        return;
      }

      // Verify Authentication

      if (!data.user || !data.session) {
        setError("Authentication failed.");
        return;
      }

      console.log("Authentication Successful");

      // Fetch User Profile

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("id, name, email, role, status")
          .eq("id", data.user.id)
          .single();

      // Check Profile

      if (profileError || !profile) {
        console.error(
          "Profile Error:",
          profileError?.message
        );

        await supabase.auth.signOut({
          scope: "local",
        });

        setError(
          "User profile not found. Please contact admin."
        );

        return;
      }

      // Check Intern Role

      if (profile.role !== "intern") {
        await supabase.auth.signOut({
          scope: "local",
        });

        setError("Please use the correct login portal.");

        return;
      }

      // Check Admin Approval

      if (profile.status === "pending") {
        await supabase.auth.signOut({
          scope: "local",
        });

        setError(
          "Your account is waiting for admin approval."
        );

        return;
      }

      // Check Account Status

      if (profile.status !== "active") {
        await supabase.auth.signOut({
          scope: "local",
        });

        setError(
          "Your account is inactive. Please contact admin."
        );

        return;
      }

      // Login Successful

      console.log("Intern Login Successful");

      setSuccess("Login successful!");

      navigate("/intern-module", {
        replace: true,
      });

    } catch (err) {
      console.error(
        "Unexpected Login Error:",
        err.message
      );

      setError(
        "Unable to login. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  // Resend Verification Email Function

  async function resendVerification() {

    if (resending || loading) return;

    setError("");
    setSuccess("");

    const userEmail = email.trim().toLowerCase();

    if (!userEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setResending(true);

    try {

      const { error: resendError } =
        await supabase.auth.resend({
          type: "signup",

          email: userEmail,

          options: {
            emailRedirectTo:
              "https://iapes-education-intro.vercel.app/",
          },
        });

      if (resendError) {

        console.error(
          "Verification Email Error:",
          resendError.message
        );

        console.error(
          "Verification Error Code:",
          resendError.code
        );

        if (
          resendError.code === "over_email_send_rate_limit" ||
          resendError.code === "over_request_rate_limit"
        ) {
          setError(
            "Please wait before requesting another verification email."
          );
        } else {
          setError(resendError.message);
        }

        return;
      }

      setSuccess(
        "If your account requires verification, please check your Inbox and Spam folder."
      );

      console.log("Verification request completed");

    } catch (err) {

      console.error(
        "Resend Error:",
        err.message
      );

      setError(
        "Unable to send verification email. Please try again."
      );

    } finally {
      setResending(false);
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
            `,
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
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  disabled={loading || resending}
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
                  type={
                    showPassword ? "text" : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  autoComplete="current-password"
                  disabled={loading || resending}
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
            
            <div className="iap-forgot-link">

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>
            {/* Error Message */}

            {error && (

              <div
                className="iap-auth-error"
                role="alert"
              >
                <i className="bi bi-exclamation-circle"></i>
                {" "}
                {error}
              </div>

            )}

            {/* Success Message */}

            {success && (

              <div
                className="iap-auth-success"
                role="status"
              >
                <i className="bi bi-check-circle-fill"></i>
                {" "}
                {success}
              </div>

            )}

            {/* Sign In Button */}

            <button
              type="submit"
              className="iap-auth-submit"
              disabled={loading || resending}
            >

              {loading ? "Signing In..." : "Sign In"}

              <i
                className={
                  loading
                    ? "bi bi-hourglass-split"
                    : "bi bi-arrow-right"
                }
              ></i>

            </button>

            {/* Resend Verification Email Button */}

            <button
              type="button"
              className="iap-resend-btn"
              onClick={resendVerification}
              disabled={resending || loading}
            >

              <i
                className={
                  resending
                    ? "bi bi-hourglass-split"
                    : "bi bi-envelope-check"
                }
              ></i>

              {resending
                ? "Sending Email..."
                : "Resend Verification Email"}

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
