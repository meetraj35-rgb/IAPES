import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../Style/Meetraj/ApplyNow.css";

export default function ApplyNow() {
  const heading = useRef(null);
  const [receipt, setReceipt] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    heading.current.focus();
    window.scrollTo(0, 0);
  }, [receipt]);

  function saveApplication(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const details = Object.fromEntries(new FormData(form));
    for (const field of ["name", "college", "course"]) {
      details[field] = details[field].trim();
      if (!details[field]) {
        const input = form.elements.namedItem(field);
        input.setCustomValidity("Please enter a value.");
        input.reportValidity();
        return;
      }
    }
    try {
      const random = new Uint32Array(2);
      window.crypto.getRandomValues(random);
      const reference = "IAP-" + Array.from(random, n => n.toString(36)).join("").toUpperCase();
      localStorage.setItem("iapes.application." + reference, JSON.stringify({
        ...details, reference, savedAt: new Date().toISOString()
      }));
      setReceipt(reference);
    } catch {
      setError("Your browser could not save this application. Allow site storage and try again.");
    }
  }

  return (
    <section className="iap-apply">
      <div className="iap-apply-wrap">
        <Link to="/" className="iap-apply-back"><i class="bi bi-house fs-500"></i></Link>  Home 
        <h1 ref={heading} tabIndex={-1}>{receipt ? "Application saved" : "Apply for an internship"}</h1>
        {receipt ? (
          <div className="iap-apply-panel">
            <p>Your demo application is saved in this browser.</p>
            <p>Application reference <strong>{receipt}</strong></p>
            <Link to="/" className="iap-apply-action">Return to home</Link>
          </div>
        ) : (
          <form className="iap-apply-panel" onSubmit={saveApplication}
            onInput={event => event.target.setCustomValidity("")}>
            <fieldset>
              <legend>Contact details</legend>
              <label>Full name<input name="name" autoComplete="name" required maxLength={100} /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            </fieldset>
            <fieldset>
              <legend>Education &amp; internship</legend>
              <label>College or university<input name="college" required maxLength={160} /></label>
              <label>Course<input name="course" placeholder="e.g. BCA" required maxLength={100} /></label>
              <label>Your Interest Domin<select name="interest" defaultValue="" required>
                <option value="" disabled>Select an area</option>
                {["Web Development", "Python Development", "Cyber Security", "Data Analytics", "Other"].map(area =>
                  <option key={area}>{area}</option>)}
              </select></label>
              <label>Preferred start date<input name="startDate" type="date" required /></label>
            </fieldset>
            <p>This demo saves your application on this device only.</p>
            {error && <p role="alert">{error}</p>}
            <button className="iap-apply-action" type="submit">Save application <span aria-hidden="true">→</span></button>
          </form>
        )}
      </div>
    </section>
  );
}