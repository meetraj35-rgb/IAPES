import "../../Style/Nisar/Contact.css";

const officeEmail = "info@techstrota.com";

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const message = [
      "Name: " + form.get("name"),
      "Email: " + form.get("email"),
      "",
      form.get("message"),
    ].join("\n");

    window.location.href =
      "mailto:" + officeEmail +
      "?subject=IAPES%20Internship%20Enquiry" +
      "&body=" + encodeURIComponent(message);
  }

  return (
    <main className="nisar-contact">
      <h1>Contact Us</h1>
      <p>Have a question about the internship? Get in touch with Techstrota.</p>

      <div className="nc-columns">
        <section className="nc-info">
          <h2>Techstrota office</h2>

          <h3>Address</h3>
          <address>
            503, Sterling Centre, R C Dutt Road, Near Fairfield Hotel,
            Alkapuri, Vadodara, Gujarat 390007
          </address>

          <h3>Phone</h3>
          <a href="tel:+919033476660">+91 90334 76660</a>

          <h3>Email</h3>
          <a href={"mailto:" + officeEmail}>{officeEmail}</a>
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
            Your message
            <textarea name="message" rows="4" required />
          </label>

          <button type="submit">Open email draft</button>
          <small>Review your message and press Send in your email app.</small>
        </form>
      </div>
    </main>
  );
}