import { useState } from "react";

function ContactForm() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Message sent!");
  };

  return (
    <section>
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" required placeholder="Name" />
        <input type="email" required placeholder="Email" />
        <textarea required placeholder="Message"></textarea>
        <button type="submit">Send</button>
        <div>{status}</div>
      </form>
    </section>
  );
}

export default ContactForm;
