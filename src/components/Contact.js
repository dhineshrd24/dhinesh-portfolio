import React from 'react';

const Contact = ({ email }) => (
  <section id="contact" className="section">
    <h2>Let's Connect</h2>
    <div className="contact-container">
      <p>
        I am actively seeking new opportunities and welcome any inquiries regarding collaborations, projects, or potential roles. Please feel free to reach out—I am eager to discuss how my skills can benefit your team.
      </p>
      {/* --- IMPORTANT: Replace the action URL with your Formspree endpoint --- */}
      <form 
        className="contact-form" 
        action="https://formspree.io/f/mjkakork" 
        method="POST"
      >
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required></textarea>
        </div>
        <button type="submit" className="button">Send Message</button>
      </form>
    </div>
  </section>
);

export default Contact;