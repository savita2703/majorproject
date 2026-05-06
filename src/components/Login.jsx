import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPassword, setStudentPassword] = useState("");
  const [teacherEmail, setTeacherEmail] = useState("");
  const [teacherPassword, setTeacherPassword] = useState("");

  const navigate = useNavigate();

  const handleStudentLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: studentEmail, password: studentPassword, userType: "student" }),
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userType", "student");
        localStorage.setItem("userName", data.user.name);
        localStorage.setItem("userEmail", data.user.email);
        localStorage.setItem("userId", data.user.id);
        navigate("/home");
        window.location.reload();
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Server error. Make sure the backend is running.");
    }
  };

  const handleTeacherLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: teacherEmail, password: teacherPassword, userType: "teacher" }),
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userType", "teacher");
        localStorage.setItem("userName", data.user.name);
        localStorage.setItem("userEmail", data.user.email);
        localStorage.setItem("userId", data.user.id);
        navigate("/teacher-dashboard");
        window.location.reload();
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Server error. Make sure the backend is running.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-box">
          <h2>Student Login Portal</h2>
          <form onSubmit={handleStudentLogin}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={studentEmail}
              onChange={(e) => setStudentEmail(e.target.value)}
              required
            />
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={studentPassword}
              onChange={(e) => setStudentPassword(e.target.value)}
              required
            />
            <button type="submit" className="login-btn">Login as Student</button>
          </form>
        </div>

        <div className="login-box">
          <h2>Placement Cell Portal</h2>
          <form onSubmit={handleTeacherLogin}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={teacherEmail}
              onChange={(e) => setTeacherEmail(e.target.value)}
              required
            />
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={teacherPassword}
              onChange={(e) => setTeacherPassword(e.target.value)}
              required
            />
            <button type="submit" className="login-btn">Login as Teacher</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
