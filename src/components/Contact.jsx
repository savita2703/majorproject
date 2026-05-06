import React, { useState } from "react";

const testimonials = [
  {
    name: "Ankit Sharma",
    course: "B.Tech CSE",
    message: "The placement portal helped me connect with top recruiters easily. Got placed at Google!"
  },
  {
    name: "Riya Singh",
    course: "B.Tech IT",
    message: "I tracked all my applications and interviews in one place. Highly recommended!"
  },
  {
    name: "Sweta kumari",
    course: "B.Tech ECE",
    message: "Thanks to the placement portal, I attended multiple drives and got selected at TCS."
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitMessage("");

    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        setSubmitMessage("Thank you! Your message has been received.");
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (err) {
      setSubmitMessage("Server error. Please try again later.");
    }
  };

  return (
    <section className="contact-section">
      <h2>Contact Us</h2>
      <div className="contact-container">
        <div className="contact-form">
          <h3>Send us a message</h3>
          <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
            <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} rows="5" required></textarea>
            <button type="submit">Submit</button>
          </form>
          {submitMessage && (
            <p style={{ marginTop: "15px", fontWeight: "bold", color: submitMessage.includes("Thank") ? "green" : "red" }}>
              {submitMessage}
            </p>
          )}
        </div>

        <div className="testimonials">
          <h3>Student Testimonials</h3>
          <div className="testimonial-cards">
            {testimonials.map((t, idx) => (
              <div className="testimonial-card" key={idx}>
                <p>"{t.message}"</p>
                <h4>{t.name}</h4>
                <span>{t.course}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
