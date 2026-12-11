
import React, { useState } from "react";
import { Link } from "react-router-dom";
import supabase from "../../config/supabase";
import "../../Style/Meetraj/ForgotPassword.css";

function ForgotPassword() {

  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Send Password Reset OTP

  async function sendOTP(e) {

    e.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");
    setLoading(true);

    try {

      const { error } =
        await supabase.auth.resetPasswordForEmail(
          email.trim().toLowerCase()
        );

      if (error) {
        setError(error.message);
        return;
      }

      setOtp("");
      setStep(2);

      setSuccess(
        "If your account exists, a password reset code will be sent to your email."
      );

    } catch (err) {

      setError("Unable to request OTP. Please try again.");

    } finally {

      setLoading(false);

    }
  }

  // Verify OTP and Reset Password

  async function resetPassword(e) {

    e.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");

    if (!/^\d{6,10}$/.test(otp)) {

      setError("Please enter the valid OTP from your email.");
      return;

    }

    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password) ||
      !/[^A-Za-z0-9\s]/.test(password)
    ) {

      setError(
        "Password must contain at least 8 characters, uppercase, lowercase, number and special character."
      );

      return;

    }

    if (password !== confirmPassword) {

      setError("Passwords do not match.");
      return;

    }

    setLoading(true);

    let recoveryVerified = false;

    try {

      // Verify Email Recovery OTP

      const { data, error: otpError } =
        await supabase.auth.verifyOtp({

          email: email.trim().toLowerCase(),

          token: otp,

          type: "recovery",

        });

      if (otpError) {

        setError(otpError.message);
        return;

      }

      if (!data.session) {

        setError("Recovery session could not be created.");
        return;

      }

      recoveryVerified = true;

      // Update Password

      const { error: updateError } =
        await supabase.auth.updateUser({

          password: password,

        });

      if (updateError) {

        setError(
          updateError.message +
          " Please request a new OTP and try again."
        );

        setOtp("");
        setStep(1);

        return;

      }

      setPassword("");
      setConfirmPassword("");
      setOtp("");

      setStep(3);

      setSuccess(
        "Password reset successfully! You can now sign in with your new password."
      );

    } catch (err) {

      setError("Password reset failed. Please try again.");

      if (recoveryVerified) {
        setOtp("");
        setStep(1);
      }

    } finally {

      // End Recovery Session

      if (recoveryVerified) {
        try {
          await supabase.auth.signOut({
            scope: "local",
          });
        } catch (err) {
          console.error("Session cleanup failed.");
        }
      }

      setLoading(false);

    }
  }

  return (

    <div className="iap-forgot-page">

      <div className="iap-forgot-card">

        <div className="iap-forgot-logo">

          <img
            src={`${process.env.PUBLIC_URL}/images/iapes-logo.png`}
            alt="IAPES Logo"
          />

        </div>

        <div className="iap-forgot-icon">

          <i className={`bi ${
            step === 3
              ? "bi-check-circle-fill"
              : "bi-shield-lock"
          }`}></i>

        </div>

        <h2>
          {step === 1 && "Forgot Password"}
          {step === 2 && "Reset Password"}
          {step === 3 && "Password Updated"}
        </h2>

        <p className="iap-forgot-description">

          {step === 1 &&
            "Enter your registered email to receive a verification code."}

          {step === 2 &&
            "Enter your email OTP and create a new password."}

          {step === 3 &&
            "Your password has been changed successfully."}

        </p>

        {/* Progress Steps */}

        <div className="iap-forgot-progress">

          <span className={step >= 1 ? "active" : ""}>
            1
          </span>

          <div></div>

          <span className={step >= 2 ? "active" : ""}>
            2
          </span>

          <div></div>

          <span className={step >= 3 ? "active" : ""}>
            3
          </span>

        </div>

        {/* Error Message */}

        {error && (

          <div className="iap-forgot-error" role="alert">

            <i className="bi bi-exclamation-circle"></i>

            {error}

          </div>

        )}

        {/* Success Message */}

        {success && (

          <div className="iap-forgot-success" role="status">

            <i className="bi bi-check-circle-fill"></i>

            {success}

          </div>

        )}

        {/* Step 1 - Email */}

        {step === 1 && (

          <form onSubmit={sendOTP}>

            <label htmlFor="reset-email">
              Registered Email
            </label>

            <div className="iap-forgot-input">

              <i className="bi bi-envelope"></i>

              <input
                id="reset-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />

            </div>

            <button
              type="submit"
              className="iap-forgot-btn"
              disabled={loading}
            >

              {loading ? "Sending OTP..." : "Send Reset OTP"}

              <i className="bi bi-arrow-right"></i>

            </button>

          </form>

        )}

        {/* Step 2 - OTP and New Password */}

        {step === 2 && (

          <form onSubmit={resetPassword}>

            <div className="iap-forgot-email">
              {email}
            </div>

            <label htmlFor="reset-otp">
              Email Verification OTP
            </label>

            <div className="iap-forgot-input">

              <i className="bi bi-key"></i>

              <input
                id="reset-otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="Enter OTP"
                maxLength={10}
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, ""))
                }
                disabled={loading}
                required
              />

            </div>

            <label htmlFor="new-password">
              New Password
            </label>

            <div className="iap-forgot-input">

              <i className="bi bi-lock"></i>

              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />

              <button
                type="button"
                className="iap-forgot-eye"
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >

                <i className={`bi ${
                  showPassword
                    ? "bi-eye-slash"
                    : "bi-eye"
                }`}></i>

              </button>

            </div>

            <label htmlFor="confirm-new-password">
              Confirm Password
            </label>

            <div className="iap-forgot-input">

              <i className="bi bi-shield-check"></i>

              <input
                id="confirm-new-password"
                type={showPassword ? "text" : "password"}
                placeholder="Confirm new password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                disabled={loading}
                required
              />

            </div>

            <button
              type="submit"
              className="iap-forgot-btn"
              disabled={loading}
            >

              {loading
                ? "Updating Password..."
                : "Reset Password"}

              <i className="bi bi-check-circle"></i>

            </button>

            <button
              type="button"
              className="iap-forgot-resend"
              onClick={sendOTP}
              disabled={loading}
            >
              Resend OTP
            </button>

            <button
              type="button"
              className="iap-forgot-resend"
              disabled={loading}
              onClick={() => {
                setStep(1);
                setOtp("");
                setPassword("");
                setConfirmPassword("");
                setError("");
                setSuccess("");
              }}
            >
              Change Email
            </button>

          </form>

        )}

        {/* Step 3 - Success */}

        {step === 3 && (

          <Link
            to="/intern-login"
            className="iap-forgot-btn"
          >

            Login Now

            <i className="bi bi-arrow-right"></i>

          </Link>

        )}

        {step !== 3 && (

          <Link
            to="/intern-login"
            className="iap-forgot-back"
          >

            <i className="bi bi-arrow-left"></i>

            Back to Login

          </Link>

        )}

      </div>

    </div>

  );
}

export default ForgotPassword;
