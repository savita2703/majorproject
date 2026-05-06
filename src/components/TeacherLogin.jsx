import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const TeacherLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleTeacherLogin = (e) => {
    e.preventDefault();

    // Dummy teacher login validation
    if (email === "teacher@gmail.com" && password === "12345") {
      localStorage.setItem("isTeacherLoggedIn", "true");
      navigate("/teacher-dashboard");
      window.location.reload();
    } else {
      alert("Invalid credentials! Try teacher@gmail.com / 12345");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Teacher Login</h2>
        <form onSubmit={handleTeacherLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter teacher email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            Login as Teacher
          </button>
        </form>
      </div>
    </div>
  );
};

export default TeacherLogin;
