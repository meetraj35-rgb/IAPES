
import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import { Link } from "react-router-dom";

import supabase from "../../config/supabase";

import "../../Style/Meetraj/ApplyNow.css";

function getTodayDate() {

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = type =>
    parts.find(part => part.type === type).value;

  return `${get("year")}-${get("month")}-${get("day")}`;

}

export default function ApplyNow() {

  const heading = useRef(null);

  const [receipt, setReceipt] = useState("");

  const [error, setError] = useState("");

  const [saving, setSaving] = useState(false);

  useEffect(() => {

    heading.current?.focus();

    window.scrollTo(0, 0);

  }, [receipt]);

  // =====================================
  // SAVE APPLICATION TO SUPABASE
  // =====================================

  async function saveApplication(event) {

    event.preventDefault();

    if (saving) return;

    setError("");

    const form = event.currentTarget;

    const details = Object.fromEntries(
      new FormData(form)
    );

    for (const field of [
      "name",
      "email",
      "phone",
      "college",
      "course",
    ]) {

      details[field] = String(
        details[field] || ""
      ).trim();

      if (!details[field]) {

        setError("Complete all required fields.");

        return;

      }

    }

    if (!/^[0-9]{10}$/.test(details.phone)) {

      setError(
        "Enter a valid 10-digit mobile number."
      );

      return;

    }

    setSaving(true);

    try {

      const { data, error } = await supabase.rpc(

        "submit_candidate_application",

        {
          p_name: details.name,
          p_email: details.email,
          p_phone: details.phone,
          p_college: details.college,
          p_course: details.course,
          p_domain: details.interest,
          p_start_date: details.startDate,
        }

      );

      if (error) throw error;

      if (!data) {

        throw new Error(
          "Application reference was not returned."
        );

      }

      setReceipt(data);

    } catch (err) {

      console.error("Application error:", err);

      setError(

        "Unable to submit application. Check your details and try again."

      );

    } finally {

      setSaving(false);

    }

  }

  return (

    <section className="iap-apply">

      <div className="iap-apply-wrap">

        <Link to="/" className="iap-apply-back">

          <i className="bi bi-house" />

          {" "}Home

        </Link>

        <h1 ref={heading} tabIndex={-1}>

          {receipt
            ? "Application Submitted Successfully"
            : "Apply for an Internship"}

        </h1>

        {receipt ? (

          <div className="iap-apply-panel">

            <div className="text-center mb-4">

              <i
                className="bi bi-check-circle-fill"
                style={{
                  fontSize: "60px",
                  color: "#16a34a",
                }}
              />

            </div>

            <h2>Thank you for applying!</h2>

            <p>

              Your internship application has been
              submitted successfully.

            </p>

            <p>

              The administrator will review your
              application.

            </p>

            <p style={{ overflowWrap: "anywhere" }}>

              Application Reference:

              <br />

              <strong>{receipt}</strong>

            </p>

            <p>

              Please keep this reference for future
              communication.

            </p>

            <Link
              to="/"
              className="iap-apply-action"
            >

              Return to Home

            </Link>

          </div>

        ) : (

          <form
            className="iap-apply-panel"
            onSubmit={saveApplication}
          >

            {/* Contact Information */}

            <fieldset disabled={saving}>

              <legend>Contact Details</legend>

              <label>

                Full Name

                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                />

              </label>

              <label>

                Email Address

                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                />

              </label>

              <label>

                Mobile Number

                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel-national"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                />

              </label>

            </fieldset>

            {/* Education and Internship */}

            <fieldset disabled={saving}>

              <legend>

                Education &amp; Internship

              </legend>

              <label>

                College or University

                <input
                  name="college"
                  required
                  maxLength={160}
                />

              </label>

              <label>

                Course

                <input
                  name="course"
                  placeholder="e.g. BCA"
                  required
                  maxLength={100}
                />

              </label>

              <label>

                Your Interest Domain

                <select
                  name="interest"
                  defaultValue=""
                  required
                >

                  <option value="" disabled>

                    Select an area

                  </option>

                  {[
                    "Web Development",
                    "React JS Development",
                    "Python Development",
                    "Cyber Security",
                    "Data Analytics",
                    "Data Science",
                    "UI/UX Design",
                    "Other",
                  ].map(area => (

                    <option key={area}>

                      {area}

                    </option>

                  ))}

                </select>

              </label>

              <label>

                Preferred Start Date

                <input
                  name="startDate"
                  type="date"
                  min={getTodayDate()}
                  required
                />

              </label>

            </fieldset>

            <p>

              Your application details will be
              stored securely for internship
              recruitment and reviewed by the
              authorized administrator.

            </p>

            {error && (

              <p
                className="alert alert-danger"
                role="alert"
              >

                {error}

              </p>

            )}

            <button
              className="iap-apply-action"
              type="submit"
              disabled={saving}
            >

              {saving
                ? "Submitting..."
                : "Submit Application"}

              {" "}

              <span aria-hidden="true">→</span>

            </button>

          </form>

        )}

      </div>

    </section>

  );

}
