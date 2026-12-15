import React, { useState } from "react";
import supabase from "../../config/supabase";
import "../../Style/Nisar/Contact.css";

// TECHSTROTA CONTACT DETAILS

const officeEmail = "info@techstrota.com";

const officeAddress =
  "503, Sterling Centre, R.C. Dutt Road, Near Fairfield Hotel, Alkapuri, Vadodara, Gujarat 390007, India";

const mapLocation =
  "https://www.google.com/maps/search/?api=1&query=TechStrota+503+Sterling+Centre+Alkapuri+Vadodara";

export default function Contact() {

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // SAVE ENQUIRY TO SUPABASE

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

        {/* TECHSTROTA CONTACT INFORMATION */}

        <section className="nc-info">

          <h2>TechStrota</h2>

          <dl>

            {/* OFFICE ADDRESS */}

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

            {/* MOBILE NUMBERS */}

            <dt>Call us</dt>

            <dd>

              <a href="tel:+919033476660">
                +91 90334 76660
              </a>

              <br />

              <a href="tel:+918128840055">
                +91 81288 40055
              </a>

            </dd>

            {/* EMAIL ADDRESS */}

            <dt>Email us</dt>

            <dd>
              <a href={`mailto:${officeEmail}`}>
                {officeEmail}
              </a>
            </dd>

            {/* OFFICIAL WEBSITE */}

            <dt>Official website</dt>

            <dd>

              <a
                href="https://www.techstrota.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.techstrota.com
              </a>

            </dd>

          </dl>

        </section>

        {/* INTERNSHIP ENQUIRY FORM */}

        <form
          className="nc-form"
          onSubmit={handleSubmit}
        >

          <h2>Internship enquiry</h2>

          {/* FULL NAME */}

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

          {/* EMAIL */}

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

          {/* MOBILE NUMBER */}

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

          {/* SUBJECT */}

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

          {/* MESSAGE */}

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

          {/* SUCCESS MESSAGE */}

          {success && (

            <div className="nc-success" role="status">

              <i className="bi bi-check-circle-fill" />

              {" "}{success}

            </div>

          )}

          {/* ERROR MESSAGE */}

          {error && (

            <div className="nc-error" role="alert">

              <i className="bi bi-exclamation-circle" />

              {" "}{error}

            </div>

          )}

          {/* SUBMIT BUTTON */}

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