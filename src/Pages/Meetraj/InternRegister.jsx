import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../Style/Meetraj/Auth.css";
import "../../Style/Meetraj/InternRegister.css";

function InternRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    college: "",
    course: "",
    domain: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  }

  function handleRegister(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Frontend demonstration only
    setSuccess(
      "Form validated successfully! Account creation requires backend integration."
    );

    setForm((previous) => ({
      ...previous,
      password: "",
      confirmPassword: "",
    }));
  }

  const fields = [
    {
      name: "name",
      label: "Full Name",
      icon: "person",
      type: "text",
      placeholder: "Enter your full name",
    },
    {
      name: "email",
      label: "Email Address",
      icon: "envelope",
      type: "email",
      placeholder: "Enter your email",
    },
    {
      name: "mobile",
      label: "Mobile Number",
      icon: "telephone",
      type: "tel",
      placeholder: "Enter mobile number",
    },
    {
      name: "college",
      label: "College Name",
      icon: "building",
      type: "text",
      placeholder: "Enter college name",
    },
  ];

  return (
    <div className="iap-auth-page intern-register-page">

      <div className="iap-register-container">

        <div className="iap-register-heading">

          <div className="iap-auth-form-icon">
            <i className="bi bi-person-plus-fill"></i>
          </div>

          <span className="iap-auth-tag">
            INTERN REGISTRATION
          </span>

          <h1>Create Your Account</h1>

          <p>
            Take your first step towards a successful career.
          </p>

        </div>

        <form onSubmit={handleRegister}>

          <div className="iap-register-grid">

            {/* Basic Details */}
            {fields.map((field) => (
              <div className="iap-auth-field" key={field.name}>

                <label htmlFor={field.name}>{field.label}</label>

                <div className="iap-auth-input">
                  <i className={`bi bi-${field.icon}`}></i>

                  <input
                    id={field.name}
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={handleChange}
                    maxLength={field.name === "mobile" ? 10 : undefined}
                    required
                  />
                </div>

              </div>
            ))}

            {/* Course */}
            <div className="iap-auth-field">
              <label htmlFor="course">Course</label>

              <div className="iap-auth-input">
                <i className="bi bi-mortarboard"></i>

                <select
                  id="course"
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Course</option>
                  <option value="BCA">BCA</option>
                  <option value="MCA">MCA</option>
                  <option value="BSc IT">B.Sc IT</option>
                  <option value="BTech">B.Tech</option>
                  <option value="BE">B.E.</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Internship Domain */}
            <div className="iap-auth-field">
              <label htmlFor="domain">Internship Domain</label>

              <div className="iap-auth-input">
                <i className="bi bi-briefcase"></i>

                <select
                  id="domain"
                  name="domain"
                  value={form.domain}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Domain</option>
                  <option value="Web Development">Web Development</option>
                  <option value="React JS">React JS</option>
                  <option value="Python Development">Python Development</option>
                  <option value="Cyber Security">Cyber Security</option>
                  <option value="UI UX Design">UI/UX Design</option>
                  <option value="Data Science">Data Science</option>
                </select>
              </div>
            </div>

            {/* Password Fields */}
            {[
              ["password", "Password"],
              ["confirmPassword", "Confirm Password"],
            ].map(([name, label]) => (
              <div className="iap-auth-field" key={name}>

                <label htmlFor={name}>{label}</label>

                <div className="iap-auth-input">
                  <i className="bi bi-lock"></i>

                  <input
                    id={name}
                    type={showPassword ? "text" : "password"}
                    name={name}
                    placeholder={label}
                    value={form[name]}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    className="iap-password-toggle"
                    aria-label={showPassword ? "Hide passwords" : "Show passwords"}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`bi bi-${showPassword ? "eye-slash" : "eye"}`}></i>
                  </button>
                </div>

              </div>
            ))}

          </div>

          {error && (
            <div className="iap-auth-error" role="alert">
              {error}
            </div>
          )}

          {success && (
            <div className="iap-auth-success" role="status">
              <i className="bi bi-check-circle"></i> {success}
            </div>
          )}

          <button type="submit" className="iap-auth-submit">
            Create Account
            <i className="bi bi-arrow-right"></i>
          </button>

        </form>

        <div className="iap-auth-bottom">
          Already have an account?{" "}
          <Link to="/intern-login">Login Now</Link>
        </div>

        <Link to="/" className="iap-auth-back">
          <i className="bi bi-arrow-left"></i> Back to Home
        </Link>

      </div>
    </div>
  );
}

export default InternRegister;