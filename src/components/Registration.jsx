import React, { useState } from "react";

const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    course: "",
    roll: "",
    phone: "",
    linkedin: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        setMessage("Registration successful! You can now login.");
        setFormData({ name: "", email: "", password: "", course: "", roll: "", phone: "", linkedin: "" });
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      setMessage("Server error. Make sure the backend is running.");
    }
  };

  return (
    <section className="registration-section">
      <h2>Student Registration</h2>
      <form className="registration-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        <select name="course" value={formData.course} onChange={handleChange} required>
          <option value="">Select Course</option>
          <option value="B.Tech CSE">B.Tech CSE</option>
          <option value="B.Tech IT">B.Tech IT</option>
          <option value="B.Tech ECE">B.Tech ECE</option>
          <option value="B.Tech ME">B.Tech ME</option>
          <option value="MBA">MBA</option>
          <option value="MCA">MCA</option>
        </select>
        <input type="text" name="roll" placeholder="Roll Number" value={formData.roll} onChange={handleChange} required />
        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
        <input type="url" name="linkedin" placeholder="LinkedIn Profile (optional)" value={formData.linkedin} onChange={handleChange} />
        <button type="submit">Register</button>
        {message && (
          <p style={{
            marginTop: "15px",
            textAlign: "center",
            color: message.includes("successful") ? "green" : "red",
            fontWeight: "bold"
          }}>
            {message}
          </p>
        )}
      </form>
    </section>
  );
};

export default Registration;
