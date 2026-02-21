import React from 'react';

const Contact: React.FC = () => (
  <div className="page">
    <h1>Contact Us</h1>
    <h2>Get in Touch</h2>
    <form onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
      <input type="text" placeholder="Your name" required />
      <input type="email" placeholder="your.email@example.com" required />
      <input type="tel" placeholder="+91 98765 43210" />
      <textarea placeholder="How can we help you?" required></textarea>
      <button type="submit">Send Message</button>
    </form>
    <h2>Contact Information</h2>
    <p>Phone: +91 98765 43210</p>
    <p>Email: sk.saloon@example.com</p>
    <p>Address: Kanchipuram, Tamil Nadu, India</p>
    <p>Hours: Mon-Sat 9AM-8PM, Sun 10AM-6PM</p>
  </div>
);

export default Contact;
