import "../../Style/Nisar/Contact.css";

const officeEmail = "info@techstrota.com";
const officeAddress =
  "503, Sterling Centre, R C Dutt Road, Near Fairfield Hotel, Alkapuri, Vadodara, Gujarat 390007";

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const subject = form.get("subject");
    const body = [
      "Name: " + form.get("name").trim(),
      "Email: " + form.get("email").trim(),
      "Mobile: " + (form.get("mobile").trim() || "Not provided"),
      "",
      form.get("message").trim(),
    ].join("\n");

    window.location.href =
      `mailto:${officeEmail}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="nisar-contact" aria-labelledby="contact-title">
      <h1 id="contact-title">Contact Us</h1>
      <p className="nc-intro">
        Have a question about applying, interviews or offer letters?
        Get in touch with the internship team.
      </p>

      <div className="nc-columns">
        <section className="nc-info">
          <h2>Techstrota office</h2>

          <dl>
            <dt>Visit us</dt>
            <dd>
              <address>{officeAddress}</address>
              <a
                href={
                  "https://www.google.com/maps/search/?api=1&query=" +
                  encodeURIComponent("Techstrota, " + officeAddress)
                }
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps ↗
              </a>
            </dd>

            <dt>Call us</dt>
            <dd>
              <a href="tel:+919033476660">+91 90334 76660</a>
            </dd>

            <dt>Email us</dt>
            <dd>
              <a href={"mailto:" + officeEmail}>{officeEmail}</a>
            </dd>
          </dl>
        </section>

        <form className="nc-form" onSubmit={handleSubmit}>
          <h2>Internship enquiry</h2>

          <label>
            Full name
            <input name="name" autoComplete="name" required />
          </label>

          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required />
          </label>

          <label>
            Mobile number (optional)
            <input name="mobile" type="tel" autoComplete="tel" />
          </label>

          <label>
            Subject
            <select name="subject" defaultValue="" required>
              <option value="" disabled>Select a topic</option>
              <option>Internship application</option>
              <option>Interview schedule</option>
              <option>Offer letter</option>
              <option>General enquiry</option>
            </select>
          </label>

          <label>
            Message
            <textarea name="message" rows="4" required />
          </label>

          <button type="submit">Open email draft</button>
          <small>Review your message and press Send in your email app.</small>
        </form>
      </div>
    </section>
  );
}