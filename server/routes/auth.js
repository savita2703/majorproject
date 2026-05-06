const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs");

const dataPath = path.join(__dirname, "..", "data", "users.json");

function readUsers() {
  return JSON.parse(fs.readFileSync(dataPath, "utf-8"));
}

function writeUsers(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// POST /api/auth/login
router.post("/login", (req, res) => {
  const { email, password, userType } = req.body;
  const users = readUsers();

  if (userType === "student") {
    const student = users.students.find(
      (s) => s.email === email && s.password === password
    );
    if (student) {
      return res.json({
        success: true,
        user: { id: student.id, name: student.name, email: student.email, userType: "student" },
      });
    }
  } else if (userType === "teacher") {
    const teacher = users.teachers.find(
      (t) => t.email === email && t.password === password
    );
    if (teacher) {
      return res.json({
        success: true,
        user: { id: teacher.id, name: teacher.name, email: teacher.email, userType: "teacher" },
      });
    }
  }

  res.json({ success: false, message: "Invalid email or password" });
});

// POST /api/auth/register
router.post("/register", (req, res) => {
  const { name, email, password, course, roll, phone, linkedin } = req.body;
  const users = readUsers();

  // Check if email already exists
  const exists = users.students.find((s) => s.email === email);
  if (exists) {
    return res.json({ success: false, message: "Email already registered" });
  }

  const newId = users.students.length > 0 ? Math.max(...users.students.map((s) => s.id)) + 1 : 1;

  const newStudent = {
    id: newId,
    name,
    email,
    password,
    course,
    roll,
    phone,
    linkedin: linkedin || "",
  };

  users.students.push(newStudent);
  writeUsers(users);

  res.json({ success: true, message: "Registration successful! You can now login.", user: { id: newId, name, email } });
});

module.exports = router;
