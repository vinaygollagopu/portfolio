import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <form className="contact-form" onSubmit={(e)=>e.preventDefault()}>
        <label>
          Name
          <input type="text" required />
        </label>
        <label>
          Email
          <input type="email" required />
        </label>
        <label>
          Message
          <textarea rows="4" required></textarea>
        </label>
        <button className="btn" type="submit">Send</button>
      </form>
    </section>
  );
}
