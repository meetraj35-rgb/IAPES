import React, { useState } from "react";

import supabase from "../../config/supabase";

import "../../Style/Nisar/Contact.css";

const officeEmail = "ns2045@gmail.com";

const officeAddress =
  "45, Miyagam Karjan, Near Railway Station, Karjan, Gujarat 391240";

const mapLocation =
  "https://www.google.com/maps/search/?api=1&query=Miyagam+Karjan+Junction+Railway+Station";

export default function Contact() {

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState("");

  const [error, setError] = useState("");

  // =====================================
  // SAVE ENQUIRY TO SUPABASE
  // =====================================

  async function handleSubmit(event) {

    event.preventDefault();

    if (loading) return;

    setSuccess("");
    setError("");

    const formElement = event.currentTarget;

    const form = new FormData(formElement);

    const details = {

      name: form.get("name").trim(),

      email: form.get("email").trim(),

      mobile: form.get("mobile").trim(),

      subject: form.get("subject"),

      message: form.get("message").trim(),

    };

    if (
      !details.name ||
      !details.email ||
      !details.subject ||
      !details.message
    ) {

      setError("Please complete all required fields.");

      return;

    }

    if (
      details.mobile &&
      !/^[0-9]{10}$/.test(details.mobile)
    ) {

      setError("Enter a valid 10-digit mobile number.");

      return;

    }

    setLoading(true);

    try {

      const { data, error } = await supabase.rpc(

        "submit_contact_enquiry",

        {

          p_name: details.name,

          p_email: details.email,

          p_mobile: details.mobile,

          p_subject: details.subject,

          p_message: details.message,

        }

      );

      if (error) throw error;

      if (data !== true) {

        throw new Error("Submission was not confirmed.");

      }

      setSuccess(
        "Your enquiry has been submitted successfully. Our team will review your message."
      );

      formElement.reset();

    } catch (err) {

      console.error("Contact enquiry error:", err);

      setError(
        "Unable to submit your enquiry. Please try again."
      );

    } finally {

      setLoading(false);

    }

  }

  return (

    <section
      className="nisar-contact"
      aria-labelledby="contact-title"
    >

      <h1 id="contact-title">Contact Us</h1>

      <p className="nc-intro">

        Have a question about applying, interviews
        or offer letters? Get in touch with the
        internship team.

      </p>

      <div className="nc-columns">

        {/* Contact Information */}

        <section className="nc-info">

          <h2>Binary Brothers</h2>

          <dl>

            <dt>Visit us</dt>

            <dd>

              <address>{officeAddress}</address>

              <a
                href={mapLocation}
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps
              </a>

            </dd>

            <dt>Call us</dt>

            <dd>

              <a href="tel:+918238764366">
                +91 8238764366
              </a>

            </dd>

            <dt>Email us</dt>

            <dd>

              <a href={`mailto:${officeEmail}`}>
                {officeEmail}
              </a>

            </dd>

          </dl>

        </section>

        {/* Contact Form */}

        <form
          className="nc-form"
          onSubmit={handleSubmit}
        >

          <h2>Internship enquiry</h2>

          <label>

            Full name

            <input
              name="name"
              autoComplete="name"
              placeholder="Enter full name"
              maxLength={100}
              disabled={loading}
              required
            />

          </label>

          <label>

            Email address

            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter email address"
              maxLength={254}
              disabled={loading}
              required
            />

          </label>

          <label>

            Mobile number (optional)

            <input
              name="mobile"
              type="tel"
              autoComplete="tel"
              placeholder="Enter mobile number"
              pattern="[0-9]{10}"
              maxLength={10}
              disabled={loading}
            />

          </label>

          <label>

            Subject

            <select
              name="subject"
              defaultValue=""
              disabled={loading}
              required
            >

              <option value="" disabled>
                Select a topic
              </option>

              <option>Internship application</option>

              <option>Interview schedule</option>

              <option>Offer letter</option>

              <option>General enquiry</option>

            </select>

          </label>

          <label>

            Message

            <textarea
              name="message"
              rows="4"
              maxLength={2000}
              placeholder="Write your message..."
              disabled={loading}
              required
            />

          </label>

          {/* Success Message */}

          {success && (

            <div className="nc-success" role="status">

              <i className="bi bi-check-circle-fill" />

              {" "}{success}

            </div>

          )}

          {/* Error Message */}

          {error && (

            <div className="nc-error" role="alert">

              <i className="bi bi-exclamation-circle" />

              {" "}{error}

            </div>

          )}

          {/* Submit Button */}

          <button type="submit" disabled={loading}>

            <i className="bi bi-send-fill" />

            {" "}

            {loading ? "Submitting..." : "Send Message"}

          </button>

          <small>

            Your enquiry will be saved for review
            by the internship team.

          </small>

        </form>

      </div>

    </section>

  );

}